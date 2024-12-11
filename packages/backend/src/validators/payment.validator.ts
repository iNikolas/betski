import { body } from "express-validator";
// import { Chain } from "../constants";

export const createPaymentValidator = [
  body("usdAmount")
    .isFloat({ min: 50 })
    .withMessage("usdAmount must be a number greater than 50"),
  body("coinId").isMongoId().withMessage("coinId must be a mongoId"),
  // body("network")
  //   .custom((value) => Object.values(Chain).includes(value))
  //   .withMessage("network must be a valid chain"),
];

export const submitSolTxValidator = [
  body("signedTx").isString().withMessage("signedTx is required"),
  body("paymentId").isMongoId().withMessage("paymentId must be a mongoId"),
];
