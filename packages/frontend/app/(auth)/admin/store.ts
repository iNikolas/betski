import { create } from "zustand";
import { persist } from "zustand/middleware";

import { AddTransactionFormValues, EditView } from "./types";
import { addTransactionDefaulsFormValues } from "./_config/constants";

export const useEditViewModalStore = create<{
  view: EditView | null;
  viewChanged: (val: EditView | null) => void;
}>((set) => ({
  view: null,
  viewChanged: (view) => set({ view }),
}));

export const useSearchStore = create(
  persist<{
    value: string;
    valueChanged: (value: string) => void;
  }>(
    (set) => ({
      value: "",
      valueChanged: (value) => set({ value }),
    }),
    { name: "search-wallet-storage" }
  )
);

export const usePaymentMethodStore = create<{
  value: string;
  valueChanged: (id: string) => void;
}>((set) => ({
  value: "",
  valueChanged: (value) => set({ value }),
}));

export const useAddTransactionFormValues = create<{
  values: AddTransactionFormValues;
  valuesChanged: (values: Partial<AddTransactionFormValues>) => void;
}>((set, get) => ({
  values: addTransactionDefaulsFormValues,
  valuesChanged: (values) => set({ values: { ...get().values, ...values } }),
}));
