import express from "express";
import mongoose from "mongoose";
import Enquiry from "../src/models/enquiry";
import authMiddleware from "../middleware/authMiddleware";

const router = express.Router();

// Allow only Admin and Support roles
const requireEnquiryAccess = (
  req: express.Request,
  res: express.Response,
  next: express.NextFunction,
) => {
  if (!req.admin || !["admin", "support"].includes(req.admin.role)) {
    return res.status(403).json({
      success: false,
      message: "Access denied. Enquiry permission required.",
    });
  }

  next();
};

// GET: Fetch All Enquiries (Admin + Support)
router.get("/", authMiddleware, requireEnquiryAccess, async (req, res) => {
  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 }).lean();

    return res.status(200).json({
      success: true,
      message: "Enquiries fetched successfully",
      total: enquiries.length,
      data: enquiries,
    });
  } catch (error) {
    console.error("Fetch Enquiries Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch enquiries",
    });
  }
});

// GET: Dashboard Statistics (Admin + Support)

router.get("/stats", authMiddleware, requireEnquiryAccess, async (req, res) => {
  try {
    const [
      totalEnquiries,
      pendingEnquiries,
      contactedEnquiries,
      inProgressEnquiries,
      completedEnquiries,
      closedEnquiries,
      uniqueCustomers,
    ] = await Promise.all([
      Enquiry.countDocuments(),
      Enquiry.countDocuments({ status: "pending" }),
      Enquiry.countDocuments({ status: "contacted" }),
      Enquiry.countDocuments({ status: "in-progress" }),
      Enquiry.countDocuments({ status: "completed" }),
      Enquiry.countDocuments({ status: "closed" }),
      Enquiry.distinct("email"),
    ]);

    return res.status(200).json({
      success: true,
      data: {
        totalEnquiries,
        totalCustomers: uniqueCustomers.length,
        pendingEnquiries,
        contactedEnquiries,
        inProgressEnquiries,
        completedEnquiries,
        closedEnquiries,
      },
    });
  } catch (error) {
    console.error("Dashboard Stats Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch dashboard statistics",
    });
  }
});

// POST: Create New Public Enquiry
router.post("/", async (req, res) => {
  try {
    const {
      fullName,
      company,
      email,
      mobile,
      service,
      message,
      privacyConsent,
    } = req.body;

    if (
      !fullName ||
      !email ||
      !mobile ||
      !service ||
      !message ||
      privacyConsent !== true
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields.",
      });
    }

    const newEnquiry = await Enquiry.create({
      fullName,
      company,
      email,
      mobile,
      service,
      message,
      privacyConsent,
    });

    return res.status(201).json({
      success: true,
      message: "Enquiry submitted successfully!",
      data: newEnquiry,
    });
  } catch (error) {
    console.error("Enquiry Error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong.",
    });
  }
});

// PATCH: Update Enquiry Status (Admin + Support)
router.patch(
  "/:id/status",
  authMiddleware,
  requireEnquiryAccess,
  async (req, res) => {
    try {
      const id = String(req.params.id);
      const { status } = req.body;

      const allowedStatuses = [
        "pending",
        "contacted",
        "in-progress",
        "completed",
        "closed",
      ];

      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({
          success: false,
          message: "Invalid enquiry ID",
        });
      }

      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid enquiry status",
        });
      }

      const updatedEnquiry = await Enquiry.findByIdAndUpdate(
        id,
        { status },
        { new: true, runValidators: true },
      );

      if (!updatedEnquiry) {
        return res.status(404).json({
          success: false,
          message: "Enquiry not found",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Enquiry status updated successfully",
        data: updatedEnquiry,
      });
    } catch (error) {
      console.error("Status Update Error:", error);

      return res.status(500).json({
        success: false,
        message: "Unable to update enquiry status",
      });
    }
  },
);

export default router;
