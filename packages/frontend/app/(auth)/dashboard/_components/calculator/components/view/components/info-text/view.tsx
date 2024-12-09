"use client";

import React from "react";

import { cn } from "@/utils/helpers";

export function InfoText({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn(
        "text-[12px] text-start text-primary/40 leading-[1.25] mb-[26px]",
        className
      )}
      {...props}
    />
  );
}
