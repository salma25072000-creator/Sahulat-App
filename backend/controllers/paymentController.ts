
import { Response } from "express";
import { randomUUID } from "crypto";
import Payment from "../models/Payment";
import Wallet from "../models/Wallet";
import Booking from "../models/Booking";
import { AuthRequest } from "../middleware/authMiddleware";

export const payForBooking = async (req: AuthRequest, res: Response) => {
  try {
    const { bookingId, paymentMethod, idempotencyKey } = req.body;
    const customerId = req.user?.id;

    if (!customerId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    if (!bookingId || !paymentMethod || !idempotencyKey) {
      return res.status(400).json({
        success: false,
        message: "bookingId, paymentMethod and idempotencyKey are required",
      });
    }

    if (!["Wallet", "Cash"].includes(paymentMethod)) {
      return res.status(400).json({ success: false, message: "Invalid payment method" });
    }

    const existing = await Payment.findOne({ idempotencyKey, customerId });

    if (existing) {
      return res.status(200).json({
        success: true,
        message: "Payment already processed",
        payment: existing,
      });
    }

    const booking = await Booking.findOne({ _id: bookingId, customerId });

    if (!booking) {
      return res.status(404).json({ success: false, message: "Booking not found" });
    }

    if (["Completed", "Cancelled"].includes(booking.status)) {
      return res.status(400).json({
        success: false,
        message: "This booking cannot be paid",
      });
    }

    const amount = Number(booking.amount);

    if (!Number.isFinite(amount) || amount <= 0) {
      return res.status(400).json({ success: false, message: "Invalid booking amount" });
    }

    if (paymentMethod === "Wallet") {
      const wallet = await Wallet.findOne({ userId: customerId });

      if (!wallet || wallet.balance < amount) {
        return res.status(400).json({
          success: false,
          message: "Insufficient wallet balance",
        });
      }

      wallet.balance -= amount;
      wallet.transactions.push({
        amount,
        type: "Debit",
        description: `Payment for booking ${booking.trackingNumber}`,
        createdAt: new Date(),
      });

      await wallet.save();
    }

    const payment = await Payment.create({
      bookingId,
      customerId,
      amount,
      paymentMethod,
      status: paymentMethod === "Wallet" ? "Successful" : "Pending",
      transactionId: randomUUID(),
      idempotencyKey,
      receiptNumber: `SH-REC-${Date.now()}`,
    });

    return res.status(201).json({
      success: true,
      message: paymentMethod === "Wallet" ? "Payment successful" : "Cash payment pending collection",
      payment,
    });
  } catch (error) {
    console.error("Payment error:", error);
    return res.status(500).json({
      success: false,
      message: "Payment processing failed",
    });
  }
};

export const getMyPayments = async (req: AuthRequest, res: Response) => {
  try {
    const payments = await Payment.find({
      customerId: req.user?.id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({ success: true, payments });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to fetch payments",
    });
  }
};

export const getMyWallet = async (req: AuthRequest, res: Response) => {
  try {
    let wallet = await Wallet.findOne({ userId: req.user?.id });

    if (!wallet) {
      wallet = await Wallet.create({
        userId: req.user?.id,
        balance: 0,
        transactions: [],
      });
    }

    return res.status(200).json({ success: true, wallet });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to fetch wallet",
    });
  }
};
