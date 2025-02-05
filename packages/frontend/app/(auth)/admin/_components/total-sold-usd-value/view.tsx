"use client";

import React from "react";

import { cn, formatNumber } from "@/utils/helpers";
import { useCurrentSeedRoundQueryData } from "@/utils/hooks/queries";

export function TotalSoldUsdValue({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  const { data } = useCurrentSeedRoundQueryData();

  return (
    <span className={cn(!data && "flex items-center", className)} {...props}>
      $
      <span className={cn(!data && "skeleton h-6 w-[126px]")}>
        {data && formatNumber(data.totalTokens)}
      </span>
    </span>
  );
}
