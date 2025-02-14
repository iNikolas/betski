"use client";

import React from "react";

import { cn } from "@/utils/helpers";

import { DeleteButtonProps } from "./types";
import { useSelectedIdStore } from "../../store";

export function DeleteButton({
  className,
  selectedId,
  ...props
}: DeleteButtonProps) {
  const { idChanged } = useSelectedIdStore();

  return (
    <button
      {...(!!selectedId && { onClick: () => idChanged(selectedId) })}
      type="button"
      className={cn("btn btn-warning min-h-6", className)}
      {...props}
    >
      Delete
    </button>
  );
}
