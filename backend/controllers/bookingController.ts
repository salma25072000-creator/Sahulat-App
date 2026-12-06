import { Request, Response } from "express";
import { randomBytes } from "crypto";
import Booking from "../models/Booking";
import { AuthRequest } from "../middleware/authMiddleware";

export const createBooking = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const {
      serviceName,
      description,
      category,
      area,
      address,
      scheduledDate,
      amount,
    } = req.body;

    if (
      !serviceName ||
      !description ||
      !category ||
      !area ||
      !address ||
      !scheduledDate ||
      amount === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required booking details",
      });
    }

    if (Number(amount) < 0) {
      return res.status(400).json({
        success: false,
        message: "Amount cannot be negative",
      });
    }

    const trackingNumber =
      `SH-${new Date().getFullYear()}-${randomBytes(4)
        .toString("hex")
        .toUpperCase()}`;

    const booking = await Booking.create({
      trackingNumber,
      customerId: req.user?.id,
      serviceName,
      description,
      category,
      area,
      address,
      scheduledDate,
      amount: Number(amount),
      status: "Requested",
      statusHistory: [
        {
          status: "Requested",
          date: new Date(),
        },
      ],
    });

    return res.status(201).json({
      success: true,
      message: "Booking created successfully",
      booking,
    });
  } catch (error) {
    console.error("Create booking error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to create booking",
    });
  }
};

export const getMyBookings = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const userId = req.user?.id;
    const role = req.user?.role;

    const filter =
      role === "Provider"
        ? { providerId: userId }
        : role === "Admin"
        ? {}
        : { customerId: userId };

    const bookings = await Booking.find(filter).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      count: bookings.length,
      bookings,
    });
  } catch (error) {
    console.error("Get bookings error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch bookings",
    });
  }
};

export const updateBookingStatus = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    const allowedStatuses = [
      "Accepted",
      "On the way",
      "In Progress",
      "Completed",
      "Cancelled",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking status",
      });
    }

    const userId = req.user?.id;
    const role = req.user?.role;

    if (
      role === "Customer" &&
      booking.customerId.toString() !== userId
    ) {
      return res.status(403).json({
        success: false,
        message: "You cannot update this booking",
      });
    }

    if (
      role === "Provider" &&
      (!booking.providerId ||
        booking.providerId.toString() !== userId)
    ) {
      return res.status(403).json({
        success: false,
        message: "This booking is not assigned to you",
      });
    }

    if (
      role === "Customer" &&
      status !== "Cancelled"
    ) {
      return res.status(403).json({
        success: false,
        message: "Customers can only cancel bookings",
      });
    }

    if (
      role === "Provider" &&
      status === "Cancelled"
    ) {
      return res.status(403).json({
        success: false,
        message: "Providers cannot cancel bookings here",
      });
    }

    if (
      ["Completed", "Cancelled"].includes(booking.status)
    ) {
      return res.status(400).json({
        success: false,
        message: "This booking is already closed",
      });
    }

    booking.status = status;

booking.statusHistory.push({
  status,
  changedAt: new Date(),
});
    

    await booking.save();

    return res.status(200).json({
      success: true,
      message: "Booking status updated",
      booking,
    });
  } catch (error) {
    console.error("Update booking error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to update booking",
    });
  }
};