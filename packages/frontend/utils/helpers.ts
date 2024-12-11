import { AxiosError } from "axios";
import { toast } from "react-toastify";
import clsx, { ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { format, isThisYear, parseISO } from "date-fns";

import { colors, palette } from "@/theme";
import { ApiErrorResponse } from "@/api/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function shortenWalletAddress(fullAddress: string) {
  return `${fullAddress.slice(0, 6)}...${fullAddress.slice(-2)}`;
}

export function sanitizeNumericInput(value: string) {
  return value.replace(/[^0-9.]/g, "").replace(/(\..*?)\..*/g, "$1");
}

export function showErrorMessage(e: AxiosError<ApiErrorResponse>) {
  toast.error(e.response?.data.error ?? e.message);
}

export function showSuccessMessage(message: string) {
  toast.success(message);
}

export function formatNumber(num: number, decimals = 2) {
  return Number.parseFloat(num.toFixed(decimals)).toLocaleString();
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

export function formatDateString(dateString: string) {
  const date = parseISO(dateString);

  return format(date, `dd MMM / HH:mm${isThisYear(date) ? "" : " yyyy"}`);
}
