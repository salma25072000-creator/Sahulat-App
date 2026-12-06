
import { Router } from "express";
import { applyForVerification } from "../controllers/providerController";
import { protect, authorize } from "../middleware/authMiddleware";

const router = Router();

router.post(
  "/apply",
  protect,
  authorize("Provider"),
  applyForVerification
);

export default router;
