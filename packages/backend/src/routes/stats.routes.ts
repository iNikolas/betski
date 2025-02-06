import express from "express";
import { catchAsyncErrors } from "../middleware";
import { statsController } from "../controllers";
import { updateStatsValidator } from "../validators/stats.validator";
import AtGuard from "../middleware/AtGuard";
import AdminGuard from "../middleware/AdminGuard";

const router = express.Router();

router.get("/", catchAsyncErrors(statsController.getStats));
router.patch(
  "/",
  AtGuard,
  AdminGuard,
  updateStatsValidator,
  catchAsyncErrors(statsController.updateStats)
);

export default router;
