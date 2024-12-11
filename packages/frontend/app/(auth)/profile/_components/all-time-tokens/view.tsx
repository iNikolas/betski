"use client";

import React from "react";

import { cn } from "@/utils/helpers";
import { useProfileQueryData } from "@/utils/hooks/queries";

export function AllTimeTokens({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  const { data } = useProfileQueryData();
  return (
    <p
      className={cn(
        "text-primary font-medium text-[42px] leading-[1.25] flex items-center gap-[17px]",
        className
      )}
      {...props}
    >
      <span className={cn(!data && "skeleton h-[42px] w-[130px]")}>
        {data ? Math.floor(data.tokensBoughtAllTime) : ""}
      </span>
      BETSKI
    </p>
  );
}
