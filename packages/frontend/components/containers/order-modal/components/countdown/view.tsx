"use client";

import React from "react";

import { cn } from "@/utils/helpers";
import { orderWarningThresholdSec } from "@/config/constants";

import { useRemainedTime } from "./utils/hooks";

export function Countdown({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  const remainedSec = useRemainedTime();

  return (
    <span
      className={cn(
        "countdown text-[16px]",
        orderWarningThresholdSec > remainedSec && "text-error",
        className
      )}
      {...props}
    >
      <span
        style={
          { "--value": Math.floor(remainedSec / 60) } as React.CSSProperties
        }
      />
      m
      <span
        className="ml-1"
        style={{ "--value": `${remainedSec % 60}` } as React.CSSProperties}
      />
      sec
    </span>
  );
}
