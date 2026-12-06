import { Request, Response } from "express";
import Booking from "../models/Booking";
import User from "../models/User";
import Provider from "../models/Provider";
import Payment from "../models/Payment";

export const getAdminReports = async (
  req: Request,
  res: Response
) => {
  try {
    const [
      totalUsers,
      totalProviders,
      totalBookings,
      statusReport,
      categoryReport,
      paymentReport,
    ] = await Promise.all([
      User.countDocuments(),
      Provider.countDocuments(),
      Booking.countDocuments(),

      Booking.aggregate([
        {
          $group: {
            _id: "$status",
            count: { $sum: 1 },
          },
        },
      ]),

      Booking.aggregate([
        {
          $group: {
            _id: "$category",
            count: { $sum: 1 },
          },
        },
      ]),

      Payment.aggregate([
        {
          $match: { status: "Successful" },
        },
        {
          $group: {
            _id: null,
            totalRevenue: { $sum: "$amount" },
            totalPayments: { $sum: 1 },
          },
        },
      ]),
    ]);

    res.status(200).json({
      success: true,
      overview: {
        totalUsers,
        totalProviders,
        totalBookings,
        totalRevenue: paymentReport[0]?.totalRevenue || 0,
        totalPayments: paymentReport[0]?.totalPayments || 0,
      },
      statusReport,
      categoryReport,
    });
  } catch (error) {
    console.error("Admin report error:", error);
    res.status(500).json({
      success: false,
      message: "Unable to generate reports",
    });
  }
};