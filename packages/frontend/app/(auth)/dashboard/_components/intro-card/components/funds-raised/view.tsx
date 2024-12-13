"use client";

import React from "react";

import { cn, formatNumber } from "@/utils/helpers";
import { useCurrentSeedRoundQueryData } from "@/utils/hooks/queries";

export function FundsRaised({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  const { data } = useCurrentSeedRoundQueryData();
  return (
    <span
      className={cn(
        "",
        !data && "skeleton h-[26px] w-[94px] inline-block translate-y-1",
        className
      )}
      {...props}
    >
      {data && formatNumber(data.totalTokens, 0)}
    </span>
  );
}
