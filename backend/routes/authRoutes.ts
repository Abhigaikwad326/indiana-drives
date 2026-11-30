import express from "express";
import Admin from "../src/models/admin";
import AdminCreationRequest from "../src/models/adminCreationRequest";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { randomInt } from "node:crypto";
import transporter from "../src/config/mailer";
import authMiddleware, { requireAdmin } from "../middleware/authMiddleware";

const router = express.Router();

// ==========================================
// 1. GET ALL ADMINS AND SUPPORT USERS
// ==========================================

router.get("/admins", authMiddleware, requireAdmin, async (req, res) => {
  try {
    const admins = await Admin.find()
      .select("name email role isEmailVerified createdAt")
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      total: admins.length,
      data: admins,
    });
  } catch (error) {
    console.error("Fetch Admins Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch users",
    });
  }
});

// ==========================================
// 2. REQUEST NEW ADMIN / SUPPORT ACCOUNT
// ==========================================

router.post(
  "/request-admin-creation",
  authMiddleware,
  requireAdmin,
  async (req, res) => {
    try {
      const { name, email, password, role } = req.body;

      if (!name || !email || !password || !role) {
        return res.status(400).json({
          success: false,
          message: "All fields are required",
        });
      }

      if (!["admin", "support"].includes(role)) {
        return res.status(400).json({
          success: false,
          message: "Invalid role selected",
        });
      }

      if (String(password).length < 8) {
        return res.status(400).json({
          success: false,
          message: "Password must be at least 8 characters",
        });
      }

      const normalizedEmail = String(email).trim().toLowerCase();

      const existingUser = await Admin.findOne({
        email: normalizedEmail,
      });

      if (existingUser) {
        return res.status(409).json({
          success: false,
          message: "This email is already registered",
        });
      }

      const requestingAdmin = await Admin.findById(req.admin?.id);

      if (!requestingAdmin || !requestingAdmin.isEmailVerified) {
        return res.status(403).json({
          success: false,
          message: "Verified Admin account required",
        });
      }

      const otp = randomInt(100000, 1000000).toString();

      const otpHash = await bcrypt.hash(otp, 10);
      const hashedPassword = await bcrypt.hash(password, 10);

      // Remove old pending requests from this Admin
      await AdminCreationRequest.deleteMany({
        requestedBy: requestingAdmin._id,
      });

      const request = await AdminCreationRequest.create({
        requestedBy: requestingAdmin._id,
        name: String(name).trim(),
        email: normalizedEmail,
        password: hashedPassword,
        role,
        otpHash,
        otpExpiresAt: new Date(Date.now() + 5 * 60 * 1000),
      });

      try {
        // OTP goes to existing Admin email only
        await transporter.sendMail({
          from: process.env.EMAIL_USER,
          to: requestingAdmin.email,
          subject: "Indiana Drives - Account Creation OTP",
          text: `Your account creation OTP is ${otp}. It is valid for 5 minutes. Do not share it with anyone.`,
        });
      } catch (emailError) {
        await AdminCreationRequest.deleteOne({
          _id: request._id,
        });

        throw emailError;
      }

      return res.status(201).json({
        success: true,
        message: "OTP sent to your registered Admin email",
        data: {
          requestId: request._id,
          adminEmail: requestingAdmin.email,
          newUserEmail: normalizedEmail,
          role,
        },
      });
    } catch (error) {
      console.error("Account Creation Request Error:", error);

      return res.status(500).json({
        success: false,
        message: "Unable to send OTP",
      });
    }
  },
);

// ==========================================
// 3. VERIFY ADMIN OTP AND CREATE ACCOUNT
// ==========================================

router.post(
  "/verify-admin-creation",
  authMiddleware,
  requireAdmin,
  async (req, res) => {
    try {
      const { requestId, otp } = req.body;

      if (!requestId || !otp) {
        return res.status(400).json({
          success: false,
          message: "Request ID and OTP are required",
        });
      }

      if (!/^[0-9a-fA-F]{24}$/.test(String(requestId))) {
        return res.status(400).json({
          success: false,
          message: "Invalid request ID",
        });
      }

      const request = await AdminCreationRequest.findOne({
        _id: requestId,
        requestedBy: req.admin?.id,
      });

      if (!request) {
        return res.status(404).json({
          success: false,
          message: "Request not found or already used",
        });
      }

      if (request.otpExpiresAt.getTime() < Date.now()) {
        await AdminCreationRequest.deleteOne({
          _id: request._id,
        });

        return res.status(400).json({
          success: false,
          message: "OTP expired. Please request a new OTP.",
        });
      }

      const isValidOtp = await bcrypt.compare(String(otp), request.otpHash);

      if (!isValidOtp) {
        return res.status(400).json({
          success: false,
          message: "Invalid OTP",
        });
      }

      const existingUser = await Admin.findOne({
        email: request.email,
      });

      if (existingUser) {
        await AdminCreationRequest.deleteOne({
          _id: request._id,
        });

        return res.status(409).json({
          success: false,
          message: "This email is already registered",
        });
      }

      const newUser = await Admin.create({
        name: request.name,
        email: request.email,
        password: request.password,
        role: request.role,
        isEmailVerified: true,
      });

      await AdminCreationRequest.deleteOne({
        _id: request._id,
      });

      return res.status(201).json({
        success: true,
        message: "Account created successfully",
        data: {
          id: newUser._id,
          name: newUser.name,
          email: newUser.email,
          role: newUser.role,
        },
      });
    } catch (error) {
      console.error("Verify Account Creation Error:", error);

      return res.status(500).json({
        success: false,
        message: "Account creation failed",
      });
    }
  },
);

// ==========================================
// 4. ADMIN LOGIN
// ==========================================

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const admin = await Admin.findOne({
      email: String(email).trim().toLowerCase(),
    });

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    if (!admin.isEmailVerified) {
      return res.status(403).json({
        success: false,
        message: "Account is not verified",
      });
    }

    const isPasswordValid = await bcrypt.compare(password, admin.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is missing");
    }

    const token = jwt.sign(
      {
        id: admin._id.toString(),
        email: admin.email,
        role: admin.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" },
    );

    return res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        token,
        admin: {
          id: admin._id,
          name: admin.name,
          email: admin.email,
          role: admin.role,
        },
      },
    });
  } catch (error) {
    console.error("Login Error:", error);

    return res.status(500).json({
      success: false,
      message: "Login failed",
    });
  }
});

// ==========================================
// 5. ADMIN PROFILE
// ==========================================

router.get("/profile", authMiddleware, async (req, res) => {
  try {
    const admin = await Admin.findById(req.admin?.id).select(
      "name email role isEmailVerified",
    );

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Admin not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: admin,
    });
  } catch (error) {
    console.error("Profile Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch profile",
    });
  }
});

// ==========================================
// 6. PASSWORD RESET - DEVELOPMENT ONLY
// ==========================================

router.post("/reset-password", async (req, res) => {
  try {
    const { email, newPassword, resetKey } = req.body;

    if (!email || !newPassword || !resetKey) {
      return res.status(400).json({
        success: false,
        message: "Email, new password and reset key are required",
      });
    }

    if (
      !process.env.RESET_PASSWORD_KEY ||
      resetKey !== process.env.RESET_PASSWORD_KEY
    ) {
      return res.status(401).json({
        success: false,
        message: "Invalid reset key",
      });
    }

    if (String(newPassword).length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters",
      });
    }

    const admin = await Admin.findOne({
      email: String(email).trim().toLowerCase(),
    });

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Admin not found",
      });
    }

    admin.password = await bcrypt.hash(newPassword, 10);
    await admin.save();

    return res.status(200).json({
      success: true,
      message: "Password reset successfully",
    });
  } catch (error) {
    console.error("Password Reset Error:", error);

    return res.status(500).json({
      success: false,
      message: "Password reset failed",
    });
  }
});

export default router;
