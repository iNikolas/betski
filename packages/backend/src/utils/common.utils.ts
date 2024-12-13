import { StatusCodes } from "http-status-codes";

export const activeTimers: Record<string, NodeJS.Timeout> = {};

export class HttpError extends Error {
  code: StatusCodes;
  constructor(message: string, code: StatusCodes) {
    super(message);
    this.name = "HttpError";
    this.code = code;
  }
}
