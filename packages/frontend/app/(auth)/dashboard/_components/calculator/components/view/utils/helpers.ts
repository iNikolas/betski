import { formatNumber } from "@/utils/helpers";
import {
  annualGrowthRatePercentage,
  depositYears,
} from "../../../config/constants";

export function calculateRevenue(deposit: number, initialTokenPrice: number) {
  const annualTokenPriceGrowth =
    initialTokenPrice *
    Math.pow(1 + annualGrowthRatePercentage / 100, depositYears);

  return Math.round(annualTokenPriceGrowth * deposit);
}

export function calculateTokenLaunchPrice(
  tokensAmount: number,
  tokenPrice: number
) {
  return formatNumber(tokensAmount * tokenPrice);
}
