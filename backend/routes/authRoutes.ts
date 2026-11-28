import express from "express";
import Admin from "../src/models/admin";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { randomInt } from "node:crypto";
import transporter from "../src/config/mailer";
import authMiddleware from "../middleware/authMiddleware";

const router = express.Router();

// Admin Registration API

router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingAdmin = await Admin.findOne({
      email: normalizedEmail,
    });

    if (existingAdmin) {
      return res.status(409).json({
        success: false,
        message: "Admin already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // Generate secure 6-digit OTP
    const otp = randomInt(100000, 1000000).toString();

    // Hash OTP before saving
    const hashedOtp = await bcrypt.hash(otp, 10);

    // OTP expiry: 5 minutes
    const otpExpiry = new Date(Date.now() + 5 * 60 * 1000);

    const newAdmin = await Admin.create({
      name,
      email: normalizedEmail,
      password: hashedPassword,
      isEmailVerified: false,
      emailOtpHash: hashedOtp,
      emailOtpExpiresAt: otpExpiry,
    });

    try {
      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: normalizedEmail,
        subject: "Indiana Drives - Email Verification OTP",
        text: `Your verification OTP is ${otp}. It is valid for 5 minutes. Do not share this OTP with anyone.`,
      });
    } catch (emailError) {
      await Admin.deleteOne({ _id: newAdmin._id });
      throw emailError;
    }

    return res.status(201).json({
      success: true,
      message: "Registration successful. OTP sent to your email.",
      data: {
        id: newAdmin._id,
        name: newAdmin.name,
        email: newAdmin.email,
      },
    });
  } catch (error) {
    console.error("Registration Error:", error);

    return res.status(500).json({
      success: false,
      message: "Registration failed. Please try again.",
    });
  }
});
//  verify email Api
router.post("/verify-email", async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({
        success: false,
        message: "Email and OTP are required",
      });
    }

    const admin = await Admin.findOne({
      email: email.trim().toLowerCase(),
    }).select("+emailOtpHash +emailOtpExpiresAt");

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Admin not found",
      });
    }

    if (admin.isEmailVerified) {
      return res.status(400).json({
        success: false,
        message: "Email already verified",
      });
    }

    if (
      !admin.emailOtpHash ||
      !admin.emailOtpExpiresAt ||
      admin.emailOtpExpiresAt.getTime() < Date.now()
    ) {
      return res.status(400).json({
        success: false,
        message: "OTP invalid or expired",
      });
    }

    const isValid = await bcrypt.compare(String(otp), admin.emailOtpHash);

    if (!isValid) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP",
      });
    }

    admin.isEmailVerified = true;
    admin.emailOtpHash = undefined;
    admin.emailOtpExpiresAt = undefined;

    await admin.save();

    return res.status(200).json({
      success: true,
      message: "Email verified successfully",
    });
  } catch (error) {
    console.error("Verification Error:", error);

    return res.status(500).json({
      success: false,
      message: "Verification failed",
    });
  }
});

// Admin Login API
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
      email: email.trim().toLowerCase(),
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
        message: "Please verify your email first",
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
      throw new Error("JWT_SECRET is missing in .env");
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

// Admin Password Reset API (Development Only)
router.post("/reset-password", async (req, res) => {
  try {
    const { email, newPassword, resetKey } = req.body;

    if (!email || !newPassword || !resetKey) {
      return res.status(400).json({
        success: false,
        message: "Email, new password and reset key are required",
      });
    }

    if (resetKey !== process.env.RESET_PASSWORD_KEY) {
      return res.status(401).json({
        success: false,
        message: "Invalid reset key",
      });
    }

    if (newPassword.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters",
      });
    }

    const admin = await Admin.findOne({
      email: email.trim().toLowerCase(),
    });

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Admin not found",
      });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    admin.password = hashedPassword;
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

//  profile api
router.get("/profile", authMiddleware, async (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      message: "Protected API accessed successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

export default router;
