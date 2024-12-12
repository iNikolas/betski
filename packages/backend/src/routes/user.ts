import express from "express";
import UserController from "../controllers/user.controller";
import AtGuard from "../middleware/AtGuard";
import { updateUserValidator, validateGetUserPayments } from "../validators/user.validator";
import { catchAsyncErrors } from "../middleware";

const router = express.Router();

router.get("/", AtGuard, UserController.getUser);
router.patch("/", AtGuard, updateUserValidator, UserController.updateUser);
router.get(
  "/:userId/payments",
  AtGuard,
  validateGetUserPayments,
  catchAsyncErrors(UserController.getUserPayments)
);

export default router;
