"use client";

import React from "react";

import { cn } from "@/utils/helpers";

import { DeleteButtonProps } from "./types";
import { useSelectedTransactionHashStore } from "../../store";

export function DeleteButton({
  className,
  selectedTransactionHash,
  ...props
}: DeleteButtonProps) {
  const { valueChanged } = useSelectedTransactionHashStore();

  return (
    <button
      {...(!!selectedTransactionHash && {
        onClick: () => valueChanged(selectedTransactionHash),
      })}
      type="button"
      className={cn("btn btn-warning min-h-6", className)}
      {...props}
    >
      Delete
    </button>
  );
}
