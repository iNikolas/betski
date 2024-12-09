"use client";

import React from "react";

import { cn } from "@/utils/helpers";
import {
  useBalanceDetailsQueryData,
  useCurrentSeedRoundQueryData,
} from "@/utils/hooks/queries";

export function TotalSalesValue({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  const { data } = useCurrentSeedRoundQueryData();
  const { data: balanceData } = useBalanceDetailsQueryData();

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
        `$${Number(
          (data.soldTokens * balanceData.tokenPriceDollars).toFixed(2)
        ).toLocaleString()}`}
    </span>
  );
}
