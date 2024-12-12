"use client";

import React from "react";

import { cn, showSuccessMessage } from "@/utils/helpers";
import { LabelInput } from "@/components/ui/label-input";

import CopyFillIcon from "@/assets/icons/copy-fill.svg";

import { CopyInputProps } from "./types";

export function CopyInput({
  className,
  clipboardContent,
  ...props
}: CopyInputProps) {
  return (
    <div className={cn("relative", className)}>
      <LabelInput
        className="pointer-events-none [&_.input]:text-secondary-content/30"
        {...props}
      />
      <button
        type="button"
        className="absolute bottom-1.5 right-0 btn btn-ghost btn-circle z-20"
        onClick={() => {
          navigator.clipboard.writeText(clipboardContent);
          showSuccessMessage("Text copied");
        }}
      >
        <CopyFillIcon />
      </button>
    </div>
  );
}
