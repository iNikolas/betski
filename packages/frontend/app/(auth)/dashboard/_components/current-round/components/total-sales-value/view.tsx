"use client";

import React from "react";

import { cn, formatNumber } from "@/utils/helpers";
import {
  useProfileQueryData,
  useCurrentSeedRoundQueryData,
} from "@/utils/hooks/queries";

export function TotalSalesValue({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  const { data } = useCurrentSeedRoundQueryData();
  const { data: balanceData } = useProfileQueryData();

  return (
    <span
      className={cn(
        (!data || !balanceData) && "skeleton h-[17px] w-[70px]",
        className
      )}
      {...props}
    >
      {data &&
        balanceData &&
        `$${formatNumber(data.soldTokens * balanceData.tokenPriceDollars)}`}
    </span>
  );
}
