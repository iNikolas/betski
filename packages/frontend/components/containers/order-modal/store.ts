import { create } from "zustand";

import { Order } from "@/entities/trading";
import { persist } from "zustand/middleware";

export const useActiveOrderStore = create(
  persist<{
    order: Order | null;
    orderCreated: (Order: Order | null) => void;
    orderDismissed: () => void;
  }>(
    (set) => ({
      order: null,
      orderCreated: (order) => set({ order }),
      orderDismissed: () => set({ order: null }),
    }),
    {
      name: "active-order-storage",
    }
  )
);
