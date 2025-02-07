import { create } from "zustand";
import { persist } from "zustand/middleware";

import { EditView } from "./types";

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
