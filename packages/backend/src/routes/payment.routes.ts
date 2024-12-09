import express from "express";
import AtGuard from "../middleware/AtGuard";
import { paymentController } from "../controllers";
import { catchAsyncErrors } from "../middleware";
import { createPaymentValidator } from "../validators";

const router = express.Router();

router.post(
  "/",
  AtGuard,
  createPaymentValidator,
  catchAsyncErrors(paymentController.createPayment)
);
router.get(
  "/last-activities",
  AtGuard,
  catchAsyncErrors(paymentController.getLastActivities)
);

export default router;
