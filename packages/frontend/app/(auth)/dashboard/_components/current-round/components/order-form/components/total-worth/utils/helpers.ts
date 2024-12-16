import { formatNumber } from "@/utils/helpers";

export function formatWorth(value: number) {
  if (value >= 1e12) {
    return formatNumber(value / 1e12) + "t";
  }

  if (value >= 1e9) {
    return formatNumber(value / 1e9) + "b";
  }

  if (value >= 1e6) {
    return formatNumber(value / 1e6) + "m";
  }

  if (value >= 1e3) {
    return formatNumber(value / 1e3) + "k";
  }

  return formatNumber(value);
}
