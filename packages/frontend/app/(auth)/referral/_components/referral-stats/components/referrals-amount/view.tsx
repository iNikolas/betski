"use client";

import React from "react";

import { cn, formatNumber } from "@/utils/helpers";
import { useReferralStatsQueryData } from "@/utils/hooks/queries";

export function ReferralsAmount() {
  const { data } = useReferralStatsQueryData();

  return (
    <span className={cn(!data && "skeleton h-8 w-[36px]")}>
      {data && formatNumber(data.amount)}
    </span>
  );
}
