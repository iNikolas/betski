import { body } from "express-validator";
import { minPurchaseAmountInUsd } from "../constants";

export const createPaymentValidator = [
  body("usdAmount")
    .isFloat({ min: minPurchaseAmountInUsd })
    .withMessage(
      `USD Amount must be a number greater then ${minPurchaseAmountInUsd}`
    ),
  body("coinId").isMongoId().withMessage("Incorrect payment method"),
];

export const revertPaymentValidator = [
  body("transactionHash")
    .isString()
    .notEmpty()
    .withMessage("Transaction Hash must be a non-empty string"),
  body("calculateStatistic")
    .isBoolean()
    .withMessage("calculateStatistic must be a boolean"),
  body("applyReferralReward")
    .isBoolean()
    .withMessage("applyReferralReward must be a boolean"),
];

export const applyPaymentValidator = [
  ...createPaymentValidator,
  ...revertPaymentValidator,
  body("walletAddress")
    .isString()
    .notEmpty()
    .withMessage("Wallet Address must be a non-empty string"),
  body("tokenPriceUsd")
    .isFloat({ min: 0 })
    .withMessage("Token Price (Usd) must be a positive number"),
];

export const submitSolTxValidator = [
  body("signedTx").isString().withMessage("signedTx is required"),
  body("paymentId").isMongoId().withMessage("paymentId must be a mongoId"),
];
