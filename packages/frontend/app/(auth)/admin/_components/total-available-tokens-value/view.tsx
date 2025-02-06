"use client";

import React from "react";

import { cn, formatNumber } from "@/utils/helpers";
import { useCurrentSeedRoundQueryData } from "@/utils/hooks/queries";

export function TotalAvailableTokensValue({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  const { data } = useCurrentSeedRoundQueryData();

  return (
    <span
      className={cn(!data && "flex items-center gap-2.5", className)}
      {...props}
    >
      <span className={cn(!data && "skeleton h-6 w-[160px]")}>
        {data && formatNumber(data.poolAvailable)}
      </span>{" "}
      BETSKI
    </span>
  );
}
