import express from "express";
import AtGuard from "../middleware/AtGuard";
import { paymentController } from "../controllers";
import { catchAsyncErrors } from "../middleware";
import { createPaymentValidator, submitSolTxValidator } from "../validators";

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
router.post(
  "/submit-sol-tx",
  AtGuard,
  submitSolTxValidator,
  catchAsyncErrors(paymentController.submitSignedSolTx)
);
router.get("/:id", AtGuard, catchAsyncErrors(paymentController.getPaymentById));
router.get(
  "/user/:userId/get-waiting-order",
  AtGuard,
  catchAsyncErrors(paymentController.getWaitingOrder)
);

export default router;
