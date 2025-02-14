import express from "express";
import UserController from "../controllers/user.controller";
import AtGuard from "../middleware/AtGuard";
import {
  updateUserValidator,
  validateGetUserPayments,
} from "../validators/user.validator";
import { catchAsyncErrors } from "../middleware";
import AdminGuard from "../middleware/AdminGuard";

const router = express.Router();

router.get("/", AtGuard, UserController.getUser);
router.get(
  "/payments",
  AtGuard,
  validateGetUserPayments,
  catchAsyncErrors(UserController.getUserPayments)
);
router.get(
  "/:id",
  AtGuard,
  AdminGuard,
  catchAsyncErrors(UserController.getUserById)
);
router.patch("/", AtGuard, updateUserValidator, UserController.updateUser);

export default router;
