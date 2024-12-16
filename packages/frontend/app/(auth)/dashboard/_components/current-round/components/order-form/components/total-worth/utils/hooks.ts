import { useTokenPurchaseQueryData } from "@/utils/hooks/queries";
import { useAmountValueStore } from "@/app/(auth)/dashboard/store";

import { formatWorth } from "./helpers";

export function useTotalWorth() {
  const { value } = useAmountValueStore();
  const { data: tokenData } = useTokenPurchaseQueryData();

  const usdAmount = value ? Number.parseFloat(value) : 0;

  if (!tokenData) {
    return null;
  }

  return formatWorth(usdAmount / tokenData.tokenPriceDollars);
}
