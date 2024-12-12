import { body } from "express-validator";
import { minPurchaseAmountInUsd } from "../constants";
// import { Chain } from "../constants";

export const createPaymentValidator = [
  body("usdAmount")
    .isFloat({ min: minPurchaseAmountInUsd })
    .withMessage(
      `usdAmount must be a number gte ${minPurchaseAmountInUsd}`
    ),
  body("coinId").isMongoId().withMessage("coinId must be a mongoId"),
  // body("network")
  //   .custom((value) => Object.values(Chain).includes(value))
  //   .withMessage("network must be a valid chain"),
];

export const submitSolTxValidator = [
  body("signedTx").isString().withMessage("signedTx is required"),
  body("paymentId").isMongoId().withMessage("paymentId must be a mongoId"),
];
