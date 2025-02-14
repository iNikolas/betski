import express from "express";
import { catchAsyncErrors } from "../middleware";
import AtGuard from "../middleware/AtGuard";
import AdminGuard from "../middleware/AdminGuard";
import { promoController } from "../controllers/promo.controller";
import {
  createPromoValidator,
  updatePromoValidator,
} from "../validators/promo.validator";

const router = express.Router();

router.get(
  "/",
  AtGuard,
  AdminGuard,
  catchAsyncErrors(promoController.getActivePromos)
);

router.get(
  "/:id",
  AtGuard,
  AdminGuard,
  catchAsyncErrors(promoController.getPromoById)
);

router.post(
  "/",
  AtGuard,
  AdminGuard,
  createPromoValidator,
  catchAsyncErrors(promoController.createPromo)
);

router.put(
  "/:id",
  AtGuard,
  AdminGuard,
  updatePromoValidator,
  catchAsyncErrors(promoController.updatePromo)
);

router.delete(
  "/:id",
  AtGuard,
  AdminGuard,
  catchAsyncErrors(promoController.deletePromo)
);

export default router;
