import express from "express";
import AtGuard from "../middleware/AtGuard";
import { coinController } from "../controllers";
import { catchAsyncErrors } from "../middleware";

const router = express.Router();

router.get("/", AtGuard, catchAsyncErrors(coinController.getAllCoins));

export default router;
