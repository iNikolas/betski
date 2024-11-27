import express from "express";
import AuthController from "../controllers/auth.controller";
import { userAuthValidator } from "../validators/auth.validator";

const router = express.Router();

router.post("/", userAuthValidator, AuthController.authUser);

export default router;
