import { AxiosError } from "axios";
import cookie from "js-cookie";
import { toast } from "react-toastify";
import clsx, { ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { format, isThisYear, parseISO } from "date-fns";

import { colors, palette } from "@/theme";
import {
  maxUsdAmountInputValue,
  oauthIdentityTokenCookieKey,
} from "@/config/constants";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function shortenWalletAddress(fullAddress: string) {
  return `${fullAddress.slice(0, 6)}...${fullAddress.slice(-2)}`;
}

export function sanitizeNumericInput(value: string) {
  return value.replace(/[^0-9.]/g, "").replace(/(\..*?)\..*/g, "$1");
}

export function extractErrorMessage(e: unknown): string {
  if (e instanceof AxiosError) {
    return e.response?.data.error ?? e.response?.data.message ?? e.message;
  }

  if (e instanceof Error) {
    return e.message;
  }

  if (typeof e === "string") {
    return e;
  }

  return "Unknown error";
}

export function showErrorMessage(e: unknown) {
  const message = extractErrorMessage(e);
  if (message) {
    toast.error(message);
  }
}

export function showSuccessMessage(message: string) {
  toast.success(message);
}

export function formatNumber(
  num: number,
  decimals = 2,
  trailingZeros = false
): string {
  const formatted = num.toFixed(decimals);

  if (!trailingZeros) {
    return Number.parseFloat(formatted).toLocaleString();
  }

  const [integerPart, decimalPart] = formatted.split(".");
  const withSeparators = Number.parseInt(integerPart).toLocaleString();

  if (!decimals) {
    return withSeparators;
  }

  return `${withSeparators}.${decimalPart}`;
}

export function getRankColor(rank: number) {
  switch (rank) {
    case 1:
      return colors["accent-gold"];
    case 2:
      return colors["base-450"];
    case 3:
      return palette.warning;
    default:
      return "";
  }
}

export function formatDateString(dateString: string, formatter?: string) {
  const date = parseISO(dateString);

  return format(
    date,
    formatter ?? `dd MMM / HH:mm${isThisYear(date) ? "" : " yyyy"}`
  );
}

export function transformToSentenceCase(input: string) {
  const result = input
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/([A-Z])([A-Z][a-z])/g, "$1 $2")
    .toLowerCase();

  return result.charAt(0).toUpperCase() + result.slice(1);
}

export function limitNumericInput(
  input: string,
  options?: {
    maxValue?: number;
  }
) {
  const max = options?.maxValue ?? maxUsdAmountInputValue;
  return Number(sanitizeNumericInput(input)) > max ? String(max) : input;
}

export function getAccessToken(): string {
  const result = cookie.get(oauthIdentityTokenCookieKey);

  if (!result) {
    throw new Error(
      "User is not authenticated or identity token is not checked in the OAuth dashboard"
    );
  }

  return result;
}

export function isValidNumericInput(input: string) {
  return /^\d*\.?\d*$/.test(input);
}
