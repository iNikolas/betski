"use client";

import React from "react";

import { cn } from "@/utils/helpers";
import { useCurrentSeedRoundQueryData } from "@/utils/hooks/queries";

import { Divider } from "./components/divider";

export function Statistic({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  const { data } = useCurrentSeedRoundQueryData();
  return (
    <section
      className={cn(
        "text-[12px] sm:text-[14px] leading-tight w-full flex max-xs:justify-between gap-3 items-center [&>*]:flex [&>*]:items-center [&>*]:gap-1.5 max-xs:px-2.5 max-w-max sm:ml-auto",
        className
      )}
      {...props}
    >
      <p>
        Tokens Sold:
        <span
          className={cn(
            "block text-[13px] font-medium text-success",
            !data && "skeleton h-4 w-[71px]"
          )}
        >
          {data ? Math.floor(data.soldTokens).toLocaleString() : ""}
        </span>
      </p>
      <Divider />
      <p>
        Seed Round:
        <span
          className={cn(
            "block text-primary text-[14px]",
            !data && "skeleton h-4.5 w-4"
          )}
        >
          {data?.roundNumber}
        </span>
      </p>
      <Divider />
      <p>
        Sold:
        <span
          className={cn(
            "block text-primary text-[14px]",
            !data && "skeleton h-4.5 w-7"
          )}
        >
          {data && `${Math.round((100 * data.soldTokens) / data.totalTokens)}%`}
        </span>
      </p>
    </section>
  );
}
