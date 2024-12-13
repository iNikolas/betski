"use client";

import React from "react";

import { cn } from "@/utils/helpers";
import { useTokenPurchaseQueryData } from "@/utils/hooks/queries";

export function TokenPriceValue({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  const { data } = useTokenPurchaseQueryData();

  return (
    <span
      className={cn(
        "text-primary/40",
        !data && !children && "skeleton h-[14px] w-[73px]",
        className
      )}
      {...props}
    >
      {(data || children) &&
        `${Number(
          children ? children : !!data && data.tokenPriceDollars.toFixed(6)
        ).toLocaleString()}USDT`}
    </span>
  );
}
