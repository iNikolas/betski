"use client";

import React from "react";

import { cn, formatNumber } from "@/utils/helpers";
import { useCurrentSeedRoundQueryData } from "@/utils/hooks/queries";

export function TotalAvailableTokensUsdValue({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  const { data } = useCurrentSeedRoundQueryData();

  return (
    <span className={cn(!data && "flex items-center", className)} {...props}>
      $
      <span className={cn(!data && "skeleton h-6 w-[90x]")}>
        {data && formatNumber(data.poolAvailableUsd)}
      </span>
    </span>
  );
}
