import express from "express";
import { catchAsyncErrors } from "../middleware";
import { leaderboardController } from "../controllers";
import { validateGetTopUsers } from "../validators";
import AtGuard from "../middleware/AtGuard";

const router = express.Router();

router.get(
  "/",
  AtGuard,
  validateGetTopUsers,
  catchAsyncErrors(leaderboardController.getTopUsers)
);

export default router;
