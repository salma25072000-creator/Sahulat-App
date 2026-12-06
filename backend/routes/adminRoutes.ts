import { Router } from "express";

import {
  getPendingProviders,
  updateProviderVerification,
} from "../controllers/adminController";

import {
  protect,
  authorize,
} from "../middleware/authMiddleware";

const router = Router();

router.get(
  "/providers/pending",
  protect,
  authorize("Admin"),
  getPendingProviders
);

router.patch(
  "/providers/:id/verification",
  protect,
  authorize("Admin"),
  updateProviderVerification
);

export default router;