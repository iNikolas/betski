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

export async function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function retry(
  action: () => Promise<any>,
  actionName: string,
  maxRetries = 5,
  ms = 3000
) {
  let attempts = 0;
  while (attempts < maxRetries) {
    try {
      return await action();
    } catch (error) {
      attempts++;
      console.error(
        `Error during '${actionName}', attempt ${attempts}/${maxRetries}`
      );
      if (attempts >= maxRetries) {
        throw error;
      }

      await sleep(ms);
    }
  }
}
