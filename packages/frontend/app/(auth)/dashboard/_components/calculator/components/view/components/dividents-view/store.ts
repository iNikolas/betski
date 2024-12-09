import { create } from "zustand";

import { sanitizeNumericInput } from "@/utils/helpers";

export const useDividentsStore = create<{
  depositValue: string;
  deposutValueChanged: (val: string) => void;
}>((set) => ({
  depositValue: "",
  deposutValueChanged: (value) =>
    set({ depositValue: sanitizeNumericInput(value) }),
}));
