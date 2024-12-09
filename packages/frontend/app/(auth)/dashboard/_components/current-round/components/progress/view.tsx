"use client";

import React from "react";

import { cn } from "@/utils/helpers";
import { useCurrentSeedRoundQueryData } from "@/utils/hooks/queries";

export function Progress({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  const { data } = useCurrentSeedRoundQueryData();

  const progressPercentage = data
    ? (data.soldTokens * 100) / data.totalTokens
    : 0;

  return (
    <section
      className={cn(
        "w-full flex gap-0.5 [&>div]:h-1 [&>div]:rounded-[1px]",
        className
      )}
      {...props}
    >
      {!!progressPercentage && (
        <div
          style={{
            width: `${progressPercentage}%`,
          }}
          className="bg-success"
        />
      )}
      <div
        style={{
          width: `${100 - progressPercentage}%`,
        }}
        className="bg-secondary-content/40"
      />
    </section>
  );
}
