import { body } from "express-validator";
// import { Chain } from "../constants";

export const createPaymentValidator = [
  body("usdAmount").isNumeric().withMessage("usdAmount must be a numberic"),
  body("coinId").isMongoId().withMessage("coinId must be a mongoId"),
  // body("network")
  //   .custom((value) => Object.values(Chain).includes(value))
  //   .withMessage("network must be a valid chain"),
];
