"use client";

import React from "react";

import { cn } from "@/utils/helpers";
import { useCurrentSeedRoundQueryData } from "@/utils/hooks/queries";

export function TokenSoldValue({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  const { data } = useCurrentSeedRoundQueryData();

  return (
    <span
      className={cn(!data && "skeleton h-[17px] w-[90px]", className)}
      {...props}
    >
      {data && Number(data.soldTokens.toFixed(2)).toLocaleString()}
    </span>
  );
}
