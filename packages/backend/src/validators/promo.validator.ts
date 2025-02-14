import { body } from "express-validator";
import { PromoType } from "../models/promo.model";

export const createPromoValidator = [
  body("type")
    .isString()
    .isIn(Object.values(PromoType))
    .withMessage("Invalid promo type."),
  body("title").isString().notEmpty().withMessage("Title is required."),
  body("description")
    .isString()
    .notEmpty()
    .withMessage("Description is required."),
  body("validUntill").isISO8601().toDate().withMessage("Invalid date format."),
  body("isActive")
    .optional()
    .isBoolean()
    .withMessage("isActive should be a boolean."),
  body("data").isObject().withMessage("Data should be an object."),
  body("data.multiplier")
    .optional()
    .isNumeric()
    .withMessage("Multiplier should be a number."),
  body("data.address")
    .optional()
    .isString()
    .withMessage("Address should be a string."),
  body("data.promocode")
    .optional()
    .isString()
    .withMessage("Address should be a string."),
];

export const updatePromoValidator = [
  body("title")
    .optional()
    .isString()
    .notEmpty()
    .withMessage("Title should be a non-empty string."),

  body("description")
    .optional()
    .isString()
    .notEmpty()
    .withMessage("Description should be a non-empty string."),

  body("validUntill")
    .optional()
    .isISO8601()
    .toDate()
    .withMessage("Invalid date format."),

  body("isActive")
    .optional()
    .isBoolean()
    .withMessage("isActive should be a boolean."),

  body("data").optional().isObject().withMessage("Data should be an object."),

  body("data.multiplier")
    .optional()
    .isNumeric()
    .withMessage("Multiplier should be a number."),

  body("data.address")
    .optional()
    .isString()
    .withMessage("Address should be a string."),
];
