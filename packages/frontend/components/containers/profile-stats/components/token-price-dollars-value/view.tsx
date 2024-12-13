"use client";

import React from "react";

import { cn, formatNumber } from "@/utils/helpers";
import { tokenLaunchPrice } from "@/config/constants";
import { useProfileQueryData } from "@/utils/hooks/queries";

export function TokenPriceDollarsValue() {
  const { data } = useProfileQueryData();

  return (
    <span className={cn(!data && "skeleton h-8 w-[162px]")}>
      {data && `$${formatNumber(data.tokens * tokenLaunchPrice)}`}
    </span>
  );
}
