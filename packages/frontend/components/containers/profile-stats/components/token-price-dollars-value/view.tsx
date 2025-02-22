"use client";

import React from "react";
import { usePrivy } from "@privy-io/react-auth";

import { cn, formatNumber } from "@/utils/helpers";
import { tokenLaunchPrice } from "@/config/constants";
import { useProfileQueryData } from "@/utils/hooks/queries";

export function TokenPriceDollarsValue() {
  const { ready, authenticated } = usePrivy();
  const { data } = useProfileQueryData();

  const isDummyData = ready && !authenticated;

  return (
    <span className={cn(!data && !isDummyData && "skeleton h-8 w-[162px]")}>
      {(data || isDummyData) &&
        `$${formatNumber((data?.tokens ?? 0) * tokenLaunchPrice)}`}
    </span>
  );
}
