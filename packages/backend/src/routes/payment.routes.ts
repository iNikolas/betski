import express from "express";
import AtGuard from "../middleware/AtGuard";
import { paymentController } from "../controllers";
import { catchAsyncErrors } from "../middleware";
import {
  applyPaymentValidator,
  createPaymentValidator,
  revertPaymentValidator,
  submitSolTxValidator,
  validatePaginatedQueryParams,
} from "../validators";
import AdminGuard from "../middleware/AdminGuard";

const router = express.Router();

router.post(
  "/",
  AtGuard,
  createPaymentValidator,
  catchAsyncErrors(paymentController.createPayment)
);
router.post(
  "/apply",
  AtGuard,
  AdminGuard,
  applyPaymentValidator,
  catchAsyncErrors(paymentController.applyPayment)
);
router.post(
  "/revert",
  AtGuard,
  AdminGuard,
  revertPaymentValidator,
  catchAsyncErrors(paymentController.revertPayment)
);
router.get(
  "/last-activities",
  catchAsyncErrors(paymentController.getLastActivities)
);
router.post(
  "/submit-sol-tx",
  AtGuard,
  submitSolTxValidator,
  catchAsyncErrors(paymentController.submitSignedSolTx)
);
router.get(
  "/transactions/:walletAddress",
  AtGuard,
  AdminGuard,
  validatePaginatedQueryParams,
  catchAsyncErrors(paymentController.getPaymentsByWalletAddress)
);
router.get("/:id", AtGuard, catchAsyncErrors(paymentController.getPaymentById));
router.get(
  "/user/:userId/get-waiting-order",
  AtGuard,
  catchAsyncErrors(paymentController.getWaitingOrder)
);

export default router;
