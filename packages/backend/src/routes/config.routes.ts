import express, { Request, Response } from "express";
import { catchAsyncErrors } from "../middleware";
import { betskiTokenPrice, minPurchaseAmountInUsd } from "../constants";

const router = express.Router();

router.get(
  "/",
  catchAsyncErrors(async (req: Request, res: Response) => {
    res.json({
      betskiTokenPrice,
      minPurchaseAmountInUsd,
    });
  })
);

export default router;
