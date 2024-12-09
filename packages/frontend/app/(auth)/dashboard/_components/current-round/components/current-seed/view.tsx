"use client";

import React from "react";

import { cn } from "@/utils/helpers";
import { useCurrentSeedRoundQueryData } from "@/utils/hooks/queries";

export function CurrentSeed({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const { data } = useCurrentSeedRoundQueryData();
  return (
    <div
      className={cn(
        "flex gap-2 items-center text-[14px] [&>p]:flex [&>p]:items-center [&>p]:gap-1",
        className
      )}
      {...props}
    >
      <p>
        Seed round
        <span className={cn(!data && "skeleton h-[14px] w-2")}>
          {data?.roundNumber}
        </span>
      </p>
      <div className="border-r border-secondary-content/15 h-3" />
      <p>
        Phase
        <span className={cn(!data && "skeleton h-[14px] w-6")}>
          {data?.phaseNumber}
        </span>
      </p>
    </div>
  );
}
