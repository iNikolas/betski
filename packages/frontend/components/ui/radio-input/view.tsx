"use client";

import React from "react";
import { motion } from "framer-motion";

import { cn } from "@/utils/helpers";

import { useScale } from "./utils/hooks";
import { gapPx } from "./config/constants";

export function RadioInput({
  className,
  name,
  checked,
  children,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  const boundaryRef = React.useRef<HTMLDivElement | null>(null);
  const contentRef = React.useRef<HTMLDivElement | null>(null);

  const scale = useScale(contentRef, boundaryRef);

  return (
    <div
      ref={boundaryRef}
      className={cn(
        "relative w-full h-[37px] bg-base-150 rounded-md",
        className
      )}
    >
      {checked && (
        <motion.div
          layoutId={`${name}-radio-input-selected`}
          className="absolute inset-0 bg-secondary-content rounded-md z-10"
        />
      )}
      <div
        ref={contentRef}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center text-secondary-content/60 z-20 rounded-md text-nowrap w-full min-w-max max-w-max"
        style={{
          ...(checked && { color: "black" }),
          ...(scale < 1 && { fontSize: `${scale * 16}px` }),
          gap: `${gapPx}px`,
        }}
      >
        {children}
      </div>
      <input
        type="radio"
        name={name}
        className="absolute pointer-events-auto top-0 left=0 w-full h-full z-30 opacity-0 cursor-pointer rounded-md"
        {...props}
      />
    </div>
  );
}
