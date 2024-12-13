"use client";

import React from "react";

import { cn, formatNumber } from "@/utils/helpers";
import { useCurrentSeedRoundQueryData } from "@/utils/hooks/queries";

export function TotalSalesValue({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  const { data } = useCurrentSeedRoundQueryData();

  return (
    <span
      className={cn(!data && "skeleton h-[17px] w-[70px]", className)}
      {...props}
    >
      {data && `$${formatNumber(data.totalTokens)}`}
    </span>
  );
}
