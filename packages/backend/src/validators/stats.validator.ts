import { body } from "express-validator";

export const updateStatsValidator = [
  body("field")
    .exists()
    .withMessage("field is required")
    .isString()
    .withMessage("field must be a string"),
  body("value")
    .exists()
    .withMessage("value is required")
    .isFloat()
    .withMessage("value must be a number"),
];
