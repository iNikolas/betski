"use client";

import React from "react";
import { motion } from "framer-motion";

import { cn } from "@/utils/helpers";

import { SelectButtonProps } from "./types";
import { useViewStore } from "../../store";

export function SelectButton({
  className,
  children,
  ...props
}: SelectButtonProps) {
  const { view, viewChanged } = useViewStore();

  return (
    <button
      type="button"
      onClick={() => viewChanged(children)}
      className={cn(
        "relative w-full h-[43px] text-[15px] truncate flex items-center justify-center text-secondary-content overflow-hidden rounded-md",
        className
      )}
      {...props}
    >
      {view === children && (
        <motion.div
          layoutId="calculator-selected-button"
          className="absolute inset-0 bg-base-150"
        />
      )}
      <div className="relative z-10">{children}</div>
    </button>
  );
}
