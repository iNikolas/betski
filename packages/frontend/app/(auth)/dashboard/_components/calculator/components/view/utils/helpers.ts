import { formatNumber } from "@/utils/helpers";

export function calculateRevenue(
  deposit: number,
  revenueTokenPriceUsd: number
) {
  return Math.round(revenueTokenPriceUsd * deposit);
}

export function calculateTokenLaunchPrice(
  tokensAmount: number,
  tokenPrice: number
) {
  return formatNumber(Math.round(tokensAmount * tokenPrice));
}
