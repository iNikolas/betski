import { create } from "zustand";
import { persist } from "zustand/middleware";
import { ValueOf } from "next/dist/shared/lib/constants";

import { sortOptions } from "@/config/constants";

export const useSortTypeStore = create(
  persist<{
    type: ValueOf<typeof sortOptions>;
    typeChanged: (type: ValueOf<typeof sortOptions>) => void;
  }>(
    (set) => ({
      type: sortOptions.asc,
      typeChanged: (type) => set({ type }),
    }),
    { name: "sort-type-storage" }
  )
);
