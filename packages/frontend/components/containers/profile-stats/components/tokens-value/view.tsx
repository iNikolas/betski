"use client";

import React from "react";

import { cn } from "@/utils/helpers";
import { useProfileQueryData } from "@/utils/hooks/queries";

export function TokensValue() {
  const { data } = useProfileQueryData();

  return (
    <span className={cn(!data && "skeleton h-8 w-[251px]")}>
      {data && `${Math.floor(data.tokens).toLocaleString()} BETSKI`}
    </span>
  );
}
