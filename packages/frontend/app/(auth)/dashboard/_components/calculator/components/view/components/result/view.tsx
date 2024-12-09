"use client";

import React from "react";

import { cn } from "@/utils/helpers";

import { ResultProps } from "./types";

export function Result({
  className,
  children,
  value,
  isLoading = false,
  ...props
}: ResultProps) {
  return (
    <p
      className={cn(
        "bg-base-300 rounded-md h-[50px] flex items-center justify-center text-[14px] text-primary/40 gap-1.5 truncate",
        className
      )}
      {...props}
    >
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
    </p>
  );
}
