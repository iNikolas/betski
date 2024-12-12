import { create } from "zustand";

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
