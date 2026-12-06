
import mongoose, { Schema, Document } from "mongoose";

export type BookingStatus =
  | "Requested"
  | "Accepted"
  | "On the way"
  | "In Progress"
  | "Completed"
  | "Cancelled";

export interface IBooking extends Document {
  trackingNumber: string;
  customerId: mongoose.Types.ObjectId;
  providerId?: mongoose.Types.ObjectId;
  serviceName: string;
  description: string;
  category: string;
  area: string;
  address: string;
  scheduledDate: Date;
  amount: number;
  status: BookingStatus;
  statusHistory: {
    status: BookingStatus;
    changedAt: Date;
    note?: string;
  }[];
}

const bookingSchema = new Schema<IBooking>(
  {
    trackingNumber: {
      type: String,
      unique: true,
      required: true,
    },
    customerId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    providerId: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
    serviceName: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    area: {
      type: String,
      required: true,
    },
    address: {
      type: String,
      required: true,
    },
    scheduledDate: {
      type: Date,
      required: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    status: {
      type: String,
      enum: [
        "Requested",
        "Accepted",
        "On the way",
        "In Progress",
        "Completed",
        "Cancelled",
      ],
      default: "Requested",
    },
    statusHistory: [
      {
        status: {
          type: String,
          required: true,
        },
        changedAt: {
          type: Date,
          default: Date.now,
        },
        note: String,
      },
    ],
  },
  { timestamps: true }
);

const Booking = mongoose.model<IBooking>("Booking", bookingSchema);

export default Booking;
