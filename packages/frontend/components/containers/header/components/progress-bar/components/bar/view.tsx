import React from "react";

import { cn } from "@/utils/helpers";

import { BarProps } from "./types";

export function Bar({ className, fillPercentage = 0, ...props }: BarProps) {
  return (
    <div
      className={cn(
        "h-1 rounded-[1px] relative overflow-hidden bg-secondary-content/40",
        className
      )}
      {...props}
    >
      <div
        style={{ width: `${fillPercentage}%` }}
        className="absolute top-0 bottom-0 left-0 bg-accent transition-all"
      />
    </div>
  );
}
