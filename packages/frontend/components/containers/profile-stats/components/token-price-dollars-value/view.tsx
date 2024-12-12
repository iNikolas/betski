"use client";

import React from "react";

import { cn, formatNumber } from "@/utils/helpers";
import {
  useProfileQueryData,
  useTokenPurchaseQueryData,
} from "@/utils/hooks/queries";

export function TokenPriceDollarsValue() {
  const { data } = useProfileQueryData();
  const { data: tokenData } = useTokenPurchaseQueryData();

  return (
    <span className={cn((!data || !tokenData) && "skeleton h-8 w-[162px]")}>
      {data &&
        tokenData &&
        `$${formatNumber(data.tokens * tokenData.tokenPriceDollars)}`}
    </span>
  );
}
