import { create } from "zustand";

import { tokenLaunchPrice } from "@/config/constants";
import { sanitizeNumericInput } from "@/utils/helpers";

export const useRoiStore = create<{
  tokensAmount: string;
  tokenPrice: string;
  tokensAmountChanged: (val: string) => void;
}>((set) => ({
  tokensAmount: "",
  tokenPrice: tokenLaunchPrice.toString(),
  tokensAmountChanged: (val: string) =>
    set({ tokensAmount: sanitizeNumericInput(val) }),
}));
