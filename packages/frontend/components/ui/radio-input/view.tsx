"use client";

import React from "react";
import { motion } from "framer-motion";

import { cn } from "@/utils/helpers";

export function RadioInput({
  className,
  name,
  checked,
  children,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div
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
        className="absolute inset-0 flex items-center justify-center gap-2 text-secondary-content/60 z-20 rounded-md"
        style={{ ...(checked && { color: "black" }) }}
      >
        {children}
      </div>
    </div>
  );
}
