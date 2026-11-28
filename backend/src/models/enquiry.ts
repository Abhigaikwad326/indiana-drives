import mongoose, { Schema, Document } from "mongoose";

export interface IEnquiry extends Document {
  fullName: string;
  company: string;
  email: string;
  mobile: string;
  service: string;
  message: string;
  privacyConsent: boolean;
  status: string;
}

const enquirySchema = new Schema<IEnquiry>(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    company: {
      type: String,
      trim: true,
      default: "",
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },

    mobile: {
      type: String,
      required: true,
      trim: true,
    },

    service: {
      type: String,
      required: true,
    },

    message: {
      type: String,
      required: true,
    },

    privacyConsent: {
      type: Boolean,
      required: true,
    },

    status: {
      type: String,
      enum: ["pending", "contacted", "in-progress", "completed", "closed"],
      default: "pending",
    },
  },
  {
    timestamps: true,
  },
);

const Enquiry = mongoose.model<IEnquiry>("Enquiry", enquirySchema);

export default Enquiry;
