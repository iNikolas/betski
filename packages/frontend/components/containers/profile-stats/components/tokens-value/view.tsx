"use client";

import React from "react";
import { usePrivy } from "@privy-io/react-auth";

import { cn } from "@/utils/helpers";
import { useProfileQueryData } from "@/utils/hooks/queries";

export function TokensValue() {
  const { ready, authenticated } = usePrivy();
  const { data } = useProfileQueryData();

  const isDummyData = ready && !authenticated;

  return (
    <span className={cn(!data && !isDummyData && "skeleton h-8 w-[251px]")}>
      {(data || isDummyData) &&
        `${Math.floor(data?.tokens ?? 0).toLocaleString()} BETSKI`}
    </span>
  );
}
