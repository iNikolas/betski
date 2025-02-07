import express from "express";
import { catchAsyncErrors } from "../middleware";
import { referralController } from "../controllers";
import AtGuard from "../middleware/AtGuard";
import { validateGetActivities } from "../validators";
import AdminGuard from "../middleware/AdminGuard";

const router = express.Router();

router.get("/", AtGuard, catchAsyncErrors(referralController.getStats));
router.get(
  "/activities",
  AtGuard,
  validateGetActivities,
  catchAsyncErrors(referralController.getLastActivities)
);
router.get(
  "/:walletAddress",
  AtGuard,
  AdminGuard,
  catchAsyncErrors(referralController.getStatsByWalletAddress)
);

export default router;
