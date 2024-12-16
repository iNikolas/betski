"use client";

import React from "react";

import { cn } from "@/utils/helpers";

import { useTotalWorth } from "./utils/hooks";

export function TotalWorth({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  const worth = useTotalWorth();

  return (
    <em
      className={cn(
        "",
        worth == null &&
          "skeleton inline-block h-[14px] w-[125px] translate-y-0.5",
        className
      )}
      {...props}
    >
      {worth ? `${worth} BETSKI` : ""}
    </em>
  );
}
