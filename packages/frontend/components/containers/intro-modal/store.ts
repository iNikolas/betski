import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useEmailValueStore = create<{
  value: string;
  valueChanged: (val: string) => void;
}>((set) => ({
  value: "",
  valueChanged: (value) => set({ value }),
}));

export const useNameValueStore = create<{
  value: string;
  valueChanged: (val: string) => void;
}>((set) => ({
  value: "",
  valueChanged: (value) => set({ value }),
}));

export const useFirstShowStore = create(
  persist<{
    firstShow: boolean;
    firstShowChanged: (val: boolean) => void;
  }>(
    (set) => ({
      firstShow: false,
      firstShowChanged: (firstShow) => set({ firstShow }),
    }),
    { name: "first-show-storage" }
  )
);
