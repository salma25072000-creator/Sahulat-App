
import mongoose, { Schema, Document } from "mongoose";

export interface IProvider extends Document {
  userId: mongoose.Types.ObjectId;
  category: string;
  experience: number;
  description: string;
  serviceAreas: string[];
  documents: string[];
  verificationStatus: "Pending" | "Approved" | "Rejected";
  isAvailable: boolean;
}

const providerSchema = new Schema<IProvider>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    experience: {
      type: Number,
      required: true,
      min: 0,
    },
    description: {
      type: String,
      required: true,
    },
    serviceAreas: {
      type: [String],
      required: true,
    },
    documents: {
      type: [String],
      default: [],
    },
    verificationStatus: {
      type: String,
      enum: ["Pending", "Approved", "Rejected"],
      default: "Pending",
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

const Provider = mongoose.model<IProvider>("Provider", providerSchema);

export default Provider;
