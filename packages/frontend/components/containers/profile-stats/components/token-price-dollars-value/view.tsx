"use client";

import React from "react";

import { cn } from "@/utils/helpers";
import { useProfileQueryData } from "@/utils/hooks/queries";

export function TokenPriceDollarsValue() {
  const { data } = useProfileQueryData();

  return (
    <span className={cn(!data && "skeleton h-8 w-[162px]")}>
      {data &&
        `$${(data.tokens * data.tokenPriceDollars).toFixed(2).toLocaleString()}`}
    </span>
  );
}
