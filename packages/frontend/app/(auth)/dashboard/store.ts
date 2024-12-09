import { create } from "zustand";
import { persist } from "zustand/middleware";
import { ValueOf } from "next/dist/shared/lib/constants";

import { currencyTypes } from "@/config/constants";
import { sanitizeNumericInput } from "@/utils/helpers";

export const useCurrencyTypeStore = create(
  persist<{
    type: ValueOf<typeof currencyTypes>;
    typeChanged: (type: ValueOf<typeof currencyTypes>) => void;
  }>(
    (set) => ({
      type: currencyTypes.eth,
      typeChanged: (type) => set({ type }),
    }),
    { name: "currency-type-storage" }
  )
);

export const useAmountValueStore = create<{
  value: string;
  valueChanged: (val: string) => void;
}>((set) => ({
  value: "",
  valueChanged: (value) => set({ value: sanitizeNumericInput(value) }),
}));
