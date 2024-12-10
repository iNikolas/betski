import { AxiosError } from "axios";
import { toast } from "react-toastify";
import clsx, { ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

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
