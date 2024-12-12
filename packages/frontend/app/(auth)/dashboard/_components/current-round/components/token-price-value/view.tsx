"use client";

import React from "react";

import { cn } from "@/utils/helpers";
import { useTokenPurchaseQueryData } from "@/utils/hooks/queries";

export function TokenPriceValue({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  const { data } = useTokenPurchaseQueryData();

  return (
    <span
      className={cn(
        "text-primary/40",
        !data && "skeleton h-[14px] w-[73px]",
        className
      )}
      {...props}
    >
      {data &&
        `${Number(data.tokenPriceDollars.toFixed(6)).toLocaleString()}USDT`}
    </span>
  );
}
