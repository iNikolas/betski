import express from "express";
import { catchAsyncErrors } from "../middleware";
import { leaderboardController } from "../controllers";
import { validateGetTopUsers } from "../validators";
import AtGuard from "../middleware/AtGuard";

const router = express.Router();

router.get(
  "/",
  validateGetTopUsers,
  catchAsyncErrors(leaderboardController.getTopUsers)
);
router.get(
  "/user",
  AtGuard,
  validateGetTopUsers,
  catchAsyncErrors(leaderboardController.getUserPosition)
);
router.get(
  "/:walletAddress",
  AtGuard,
  catchAsyncErrors(
    leaderboardController.getUserLeaderboardPositionByWalletAddress
  )
);

export default router;
