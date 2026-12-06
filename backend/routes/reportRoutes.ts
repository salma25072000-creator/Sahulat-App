import { Router } from "express";
import { getAdminReports } from "../controllers/reportController";
import { protect, authorize } from "../middleware/authMiddleware";

const router = Router();

router.get(
  "/",
  protect,
  authorize("Admin"),
  getAdminReports
);

export default router;