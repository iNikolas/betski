import clsx, { ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function shortenWalletAddress(fullAddress: string) {
  return `${fullAddress.slice(0, 6)}...${fullAddress.slice(-2)}`;
}

export function sanitizeNumericInput(value: string) {
  return value.replace(/[^0-9.]/g, "").replace(/(\..*?)\..*/g, "$1");
}
