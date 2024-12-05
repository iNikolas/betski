import { create } from "zustand";

export const useNavbarOpenStore = create<{
  open: boolean;
  stateToggled: () => void;
}>((set, get) => ({
  open: false,
  stateToggled: () => set({ open: !get().open }),
}));
