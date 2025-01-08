import express from "express";
import { catchAsyncErrors } from "../middleware";
import { referralController } from "../controllers";
import AtGuard from "../middleware/AtGuard";
import { validateGetActivities } from "../validators";

const router = express.Router();

router.get("/", AtGuard, catchAsyncErrors(referralController.getStats));
router.get(
  "/activities",
  AtGuard,
  validateGetActivities,
  catchAsyncErrors(referralController.getLastActivities)
);

export default router;
