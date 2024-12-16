"use client";

import React from "react";

import { cn } from "@/utils/helpers";
import { useCurrentSeedRoundQueryData } from "@/utils/hooks/queries";
import { useAmountValueStore } from "@/app/(auth)/dashboard/store";

export function MaxButton({
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { data } = useCurrentSeedRoundQueryData();
  const { valueChanged } = useAmountValueStore();
  return (
    <button
      disabled={!data}
      {...(data && {
        onClick: () => valueChanged(data.poolAvailableUsd.toString()),
      })}
      type="button"
      className={cn("", className)}
      {...props}
    >
      MAX
    </button>
  );
}
