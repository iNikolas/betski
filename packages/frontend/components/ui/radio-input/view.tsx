"use client";

import React from "react";
import { motion } from "framer-motion";

import { cn } from "@/utils/helpers";

import { useScale } from "./utils/hooks";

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
      <input
        type="radio"
        name={name}
        className="absolute inset-0 z-30 opacity-0 cursor-pointer rounded-md"
        {...props}
      />
      <div
        ref={contentRef}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center gap-2 text-secondary-content/60 z-20 rounded-md text-nowrap w-full max-w-max"
        style={{
          ...(checked && { color: "black" }),
          ...(scale < 1 && { fontSize: `${scale * 16}px` }),
        }}
      >
        {children}
      </div>
    </div>
  );
}
