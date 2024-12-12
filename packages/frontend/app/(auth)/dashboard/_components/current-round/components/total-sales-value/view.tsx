"use client";

import React from "react";

import { cn, formatNumber } from "@/utils/helpers";
import {
  useCurrentSeedRoundQueryData,
  useTokenPurchaseQueryData,
} from "@/utils/hooks/queries";

export function TotalSalesValue({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  const { data } = useCurrentSeedRoundQueryData();
  const { data: tokenData } = useTokenPurchaseQueryData();

  return (
    <span
      className={cn(
        (!data || !tokenData) && "skeleton h-[17px] w-[70px]",
        className
      )}
      {...props}
    >
      {data &&
        tokenData &&
        `$${formatNumber(data.soldTokens * tokenData.tokenPriceDollars)}`}
    </span>
  );
}
