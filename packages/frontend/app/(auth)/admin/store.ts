import { create } from "zustand";

import { EditView } from "./types";

export const useEditViewModalStore = create<{
  view: EditView | null;
  viewChanged: (val: EditView | null) => void;
}>((set) => ({
  view: null,
  viewChanged: (view) => set({ view }),
}));
