import { create } from "zustand";

export const useNavbarOpenStore = create<{
  open: boolean;
  stateToggled: () => void;
  stateChanged: (open: boolean) => void;
}>((set, get) => ({
  open: false,
  stateToggled: () => set({ open: !get().open }),
  stateChanged: (open) => set({ open }),
}));
