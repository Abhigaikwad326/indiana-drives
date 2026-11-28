import express from "express";
import Enquiry from "../src/models/enquiry";
import authMiddleware from "../middleware/authMiddleware";

import mongoose from "mongoose";

const router = express.Router();

// GET: Fetch All Enquiries (Admin Only)
router.get("/", authMiddleware, async (req, res) => {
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

// POST: Create New Enquiry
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

    // Required field validation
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

    // Save enquiry in MongoDB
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
// PATCH: Update Enquiry Status (Admin Only)
router.patch("/:id/status", authMiddleware, async (req, res) => {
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
});

export default router;
