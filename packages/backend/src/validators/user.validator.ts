import { body, query } from "express-validator";

export const updateUserValidator = [
  body("name").optional().isString().withMessage("Name must be a string"),
  body("email").optional().isEmail().withMessage("Invalid email format"),
  body("discordAccount")
    .optional()
    .matches(/^.+#\d+$/)
    .withMessage("Discord account must be in the format nickname#numbers"),
  body("referralCode")
    .optional()
    .isString()
    .withMessage("referralCode must be a string"),
];

export const validateGetUserPayments = [
  query("currentPage")
    .optional()
    .isInt({ min: 1 })
    .withMessage("currentPage must be an integer >= 1"),
  query("limit")
    .optional()
    .isInt({ min: 1 })
    .withMessage("limit must be an integer >= 1"),
  query("sortBy").optional().isString().withMessage("sortBy must be a string"),
  query("sortOrder")
    .optional()
    .isIn(["asc", "desc"])
    .withMessage('sortOrder must be "asc" or "desc"'),
];
