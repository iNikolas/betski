import { create } from "zustand";
import { persist } from "zustand/middleware";

import { sanitizeNumericInput } from "@/utils/helpers";

export const useCurrencyTypeStore = create(
  persist<{
    id: string;
    typeChanged: (id: string) => void;
  }>(
    (set) => ({
      id: "",
      typeChanged: (id) => set({ id }),
    }),
    { name: "currency-type-storage" }
  )
);

export const useAmountValueStore = create(
  persist<{
    value: string;
    valueChanged: (val: string) => void;
  }>(
    (set) => ({
      value: "",
      valueChanged: (value) => set({ value: sanitizeNumericInput(value) }),
    }),
    { name: "amount-value-storage" }
  )
);
