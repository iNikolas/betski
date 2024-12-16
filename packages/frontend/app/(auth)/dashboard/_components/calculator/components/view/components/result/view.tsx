"use client";

import React from "react";

import { cn } from "@/utils/helpers";

import { ResultProps } from "./types";

export function Result({
  className,
  children,
  value,
  extra,
  isLoading = false,
  ...props
}: ResultProps) {
  return (
    <p
      className={cn(
        "bg-base-300 rounded-md h-[50px] flex flex-col gap-0.5 items-center justify-center truncate",
        className
      )}
      {...props}
    >
      <span className="flex items-center justify-center text-[14px] text-primary/40 gap-1.5">
        {children}
        {value != null && (
          <span
            className={cn(
              "text-[17px] text-secondary-content",
              isLoading && "skeleton h-[17px] w-[100px]"
            )}
          >
            {!isLoading && value}
          </span>
        )}
      </span>
      {extra}
    </p>
  );
}
