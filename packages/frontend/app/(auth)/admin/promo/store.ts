import { create } from "zustand";

import { AddPromoFormValues } from "./types";
import { addPromoDefaulsFormValues } from "./_config/constants";

export const useSelectedIdStore = create<{
  id: string;
  idChanged: (id: string) => void;
}>((set) => ({
  id: "",
  idChanged: (id) => set({ id }),
}));

export const useAddPromoFormValues = create<{
  values: AddPromoFormValues;
  valuesChanged: (values: Partial<AddPromoFormValues>) => void;
}>((set, get) => ({
  values: addPromoDefaulsFormValues,
  valuesChanged: (values) => set({ values: { ...get().values, ...values } }),
}));
