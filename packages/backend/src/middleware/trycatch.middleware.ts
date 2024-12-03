import { NextFunction, Request, Response } from "express";
import { validationResult } from "express-validator";
import { StatusCodes } from "http-status-codes";
import { HttpError } from "../utils/common.utils";

export const catchAsyncErrors = (
  middleware: (req: Request, res: Response, next: NextFunction) => Promise<any>
) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        throw new HttpError(errors.array()[0].msg, StatusCodes.BAD_REQUEST);
      }

      await middleware(req, res, next);
    } catch (err) {
      next(err);
    }
  };
};
