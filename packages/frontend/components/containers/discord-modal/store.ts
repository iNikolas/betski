import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useFirstShowDiscordStore = create(
  persist<{
    firstShow: boolean;
    firstShowChanged: (val: boolean) => void;
  }>(
    (set) => ({
      firstShow: false,
      firstShowChanged: (firstShow) => set({ firstShow }),
    }),
    { name: "first-show-discord-storage" }
  )
);
