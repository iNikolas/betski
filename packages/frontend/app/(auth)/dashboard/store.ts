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

export const useReferralCodeStore = create<{
  value: string;
  valueChanged: (val: string) => void;
}>((set) => ({
  value: "",
  valueChanged: (value) => set({ value }),
}));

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

export const useAgreeTermsCheckedStore = create<{
  value: boolean;
  valueChanged: (val: boolean) => void;
}>((set) => ({
  value: false,
  valueChanged: (value) => set({ value }),
}));

export const useShowAgreeTermsCheckboxStore = create(
  persist<{
    value: boolean;
    userId: string;
    valueChanged: (data: { value: boolean; userId: string }) => void;
  }>(
    (set) => ({
      value: true,
      userId: "",
      valueChanged: ({ value, userId }) => set({ value, userId }),
    }),
    { name: "show-agree-terms-checkbox-storage" }
  )
);
