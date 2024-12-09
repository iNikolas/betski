import express from "express";
import AuthController from "../controllers/auth.controller";
import AtGuard from "../middleware/AtGuard";
import RtGuard from "../middleware/RtGuard";
import { userAuthValidator } from "../validators/auth.validator";
import { catchAsyncErrors } from "../middleware";

const router = express.Router();

router.post("/", userAuthValidator, catchAsyncErrors(AuthController.auth));
router.post("/refresh", RtGuard, AuthController.refresh);
router.post("/logout", AtGuard, AuthController.logout);

export default router;
