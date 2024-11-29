import { body } from "express-validator";
import { solanaAddressRegex } from "../constants";

export const userAuthValidator = [
  body("address")
    .isString()
    .withMessage("Address must be a string")
    .matches(solanaAddressRegex)
    .withMessage("Invalid Solana wallet address"),
  body("signature")
    .isString()
    .withMessage("Signature must be a string")
    .notEmpty()
    .withMessage("Signature is required"),
];
