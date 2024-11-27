import { body } from "express-validator";

export const userAuthValidator = [
  body("address")
    .isString()
    .withMessage("Address must be a string")
    .isLength({ min: 48, max: 48 })
    .withMessage("Invalid TON wallet address length"),
  body("signature")
    .isString()
    .withMessage("Signature must be a string")
    .notEmpty()
    .withMessage("Signature is required"),
];
