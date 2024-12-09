import { create } from "zustand";
import { persist } from "zustand/middleware";
import { ValueOf } from "next/dist/shared/lib/constants";

import { views } from "./config/constants";

export const useViewStore = create(
  persist<{
    view: ValueOf<typeof views>;
    viewChanged: (type: ValueOf<typeof views>) => void;
  }>(
    (set) => ({
      view: views.divident,
      viewChanged: (view) => set({ view }),
    }),
    { name: "calculator-view-storage" }
  )
);
