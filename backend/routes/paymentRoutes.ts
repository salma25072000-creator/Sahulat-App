import { Router } from "express";
import {
  payForBooking,
  getMyPayments,
  getMyWallet,
} from "../controllers/paymentController";
import { protect, authorize } from "../middleware/authMiddleware";

const router = Router();

router.post(
  "/pay",
  protect,
  authorize("Customer"),
  payForBooking
);

router.get(
  "/my",
  protect,
  authorize("Customer"),
  getMyPayments
);

router.get(
  "/wallet",
  protect,
  authorize("Customer"),
  getMyWallet
);

export default router;