"use client";

import React from "react";

import { cn } from "@/utils/helpers";
import { useBalanceDetailsQueryData } from "@/utils/hooks/queries";

export function TokensValue() {
  const { data } = useBalanceDetailsQueryData();

  return (
    <span className={cn(!data && "skeleton h-8 w-[251px]")}>
      {data && `${Math.floor(data.tokens).toLocaleString()} BETSKI`}
    </span>
  );
}
