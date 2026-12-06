import { Router } from "express";

import {
  createBooking,
  getMyBookings,
  updateBookingStatus,
} from "../controllers/bookingController";

import {
  protect,
  authorize,
} from "../middleware/authMiddleware";

const router = Router();

router.post(
  "/",
  protect,
  authorize("Customer"),
  createBooking
);

router.get(
  "/my",
  protect,
  getMyBookings
);

router.patch(
  "/:id/status",
  protect,
  authorize("Customer", "Provider", "Admin"),
  updateBookingStatus
);

export default router;