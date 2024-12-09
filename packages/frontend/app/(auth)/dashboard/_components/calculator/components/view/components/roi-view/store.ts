import { create } from "zustand";

import { sanitizeNumericInput } from "@/utils/helpers";

export const useRoiStore = create<{
  tokensAmount: string;
  tokenPrice: string;
  tokensAmountChanged: (val: string) => void;
  tokenPriceChanged: (val: string) => void;
}>((set) => ({
  tokensAmount: "",
  tokenPrice: "",
  tokensAmountChanged: (val: string) =>
    set({ tokensAmount: sanitizeNumericInput(val) }),
  tokenPriceChanged: (val: string) =>
    set({ tokenPrice: sanitizeNumericInput(val) }),
}));
