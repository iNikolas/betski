"use client";

import React from "react";

import { cn, formatNumber } from "@/utils/helpers";
import { useProfileQueryData } from "@/utils/hooks/queries";

export function EarnedAmount() {
  const { data } = useProfileQueryData();

  return (
    <span className={cn(!data && "skeleton h-8 w-[113px]")}>
      {data && formatNumber(data.referralTokens, 4, true)}
    </span>
  );
}
