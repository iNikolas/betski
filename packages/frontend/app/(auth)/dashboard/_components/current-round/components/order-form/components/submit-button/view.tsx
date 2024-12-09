"use client";

import React from "react";

import { cn } from "@/utils/helpers";
import { useAmountValueStore } from "@/app/(auth)/dashboard/store";

import { SubmitButtonProps } from "./types";

export function SubmitButton({
  className,
  isLoading,
  ...props
}: SubmitButtonProps) {
  const { value } = useAmountValueStore();

  return (
    <button
      disabled={!value || isLoading}
      className={cn("btn btn-accent w-full min-h-11", className)}
      type="submit"
      {...props}
    >
      {isLoading ? <span className="loading" /> : "Buy Token"}
    </button>
  );
}
