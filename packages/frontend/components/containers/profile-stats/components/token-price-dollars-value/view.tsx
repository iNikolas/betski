"use client";

import React from "react";

import { cn, formatNumber } from "@/utils/helpers";
<<<<<<< HEAD
import {
  useProfileQueryData,
  useTokenPurchaseQueryData,
} from "@/utils/hooks/queries";
=======
import { tokenLaunchPrice } from "@/config/constants";
import { useProfileQueryData } from "@/utils/hooks/queries";
>>>>>>> fdbd86c (bugfix/bet-4/ review Anton)

export function TokenPriceDollarsValue() {
  const { data } = useProfileQueryData();
  const { data: tokenData } = useTokenPurchaseQueryData();

  return (
<<<<<<< HEAD
    <span className={cn((!data || !tokenData) && "skeleton h-8 w-[162px]")}>
      {data &&
        tokenData &&
        `$${formatNumber(data.tokens * tokenData.tokenPriceDollars)}`}
=======
    <span className={cn(!data && "skeleton h-8 w-[162px]")}>
      {data && `$${formatNumber(data.tokens * tokenLaunchPrice)}`}
>>>>>>> fdbd86c (bugfix/bet-4/ review Anton)
    </span>
  );
}
