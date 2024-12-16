"use client";

import React from "react";

import { cn, formatNumber } from "@/utils/helpers";
import { useCurrentSeedRoundQueryData } from "@/utils/hooks/queries";

export function RemainingText({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  const { data } = useCurrentSeedRoundQueryData();

  return (
    <p
      className={cn(
        "text-success",
        !data && "skeleton h-14px w-[38px]",
        className
      )}
      {...props}
    >
      {data ? `${formatNumber(100 - data.roundProgressPercentage)}%` : null}
    </p>
  );
}
