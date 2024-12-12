import express from "express";
import UserController from "../controllers/user.controller";
import AtGuard from "../middleware/AtGuard";
import { updateUserValidator } from "../validators/user.validator";
import { catchAsyncErrors } from "../middleware";

const router = express.Router();

router.get("/", AtGuard, UserController.getUser);
router.patch("/", AtGuard, updateUserValidator, UserController.updateUser);
router.get(
  "/:userId/payments",
  AtGuard,
  catchAsyncErrors(UserController.getUserPayments)
);

export default router;
