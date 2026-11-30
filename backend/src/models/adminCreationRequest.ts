import mongoose, { Schema, Document } from "mongoose";

export interface IAdminCreationRequest extends Document {
  requestedBy: mongoose.Types.ObjectId;
  name: string;
  email: string;
  password: string;
  role: "admin" | "support";
  otpHash: string;
  otpExpiresAt: Date;
}

const adminCreationRequestSchema = new Schema<IAdminCreationRequest>(
  {
    requestedBy: {
      type: Schema.Types.ObjectId,
      ref: "Admin",
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["admin", "support"],
      required: true,
    },
    otpHash: {
      type: String,
      required: true,
    },
    otpExpiresAt: {
      type: Date,
      required: true,
    },
  },
  { timestamps: true },
);

const AdminCreationRequest = mongoose.model<IAdminCreationRequest>(
  "AdminCreationRequest",
  adminCreationRequestSchema,
);

export default AdminCreationRequest;
