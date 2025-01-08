"use client";

import React from "react";

import { cn } from "@/utils/helpers";
import { useProfileQueryData } from "@/utils/hooks/queries";

import { CopyButton } from "../copy-button";

export function ReferralCode({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const { data } = useProfileQueryData();
  return (
    <div
      className={cn(
        "relative flex items-center justify-between gap-[17px] z-10",
        className
      )}
      {...props}
    >
      <span
        className={cn(
          "text-[14px] xs:text-[18px] font-medium leading-[1.25] text-primary",
          !data && "skeleton h-[42px] w-[97px] xs:w-[125px]"
        )}
      >
        {data?.referralCode}
      </span>
      <CopyButton className="max-xs:hidden" />
    </div>
  );
}
