import express from "express";
import UserController from "../controllers/user.controller";
import AtGuard from "../middleware/AtGuard";
import { updateUserValidator } from "../validators/user.validator";

const router = express.Router();

router.get("/", AtGuard, UserController.getUser);
router.patch("/", AtGuard, updateUserValidator, UserController.updateUser);

export default router;
