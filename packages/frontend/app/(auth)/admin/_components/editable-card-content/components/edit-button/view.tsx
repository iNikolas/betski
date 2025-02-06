"use client";

import React from "react";

import { cn } from "@/utils/helpers";
import SolidEditIcon from "@/assets/icons/solid-edit.svg";
import { useEditViewModalStore } from "@/app/(auth)/admin/store";

import { EditButtonProps } from "./types";

export function EditButton({ className, view, ...props }: EditButtonProps) {
  const { viewChanged } = useEditViewModalStore();

  return (
    <button
      onClick={() => viewChanged(view)}
      type="button"
      className={cn(
        "btn bg-base-150 min-h-[37px] px-[14px] font-normal text-secondary-content/60 gap-1.5 rounded-md",
        className
      )}
      {...props}
    >
      <SolidEditIcon />
      Edit
    </button>
  );
}
