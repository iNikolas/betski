import { query } from "express-validator";

export const validatePaginatedQueryParams = [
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
