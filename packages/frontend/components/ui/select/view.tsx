import React from "react";

import { cn } from "@/utils/helpers";

import { SelectProps } from "./types";

export function Select({
  className,
  children,
  value = "",
  placeholder,
  ...props
}: SelectProps) {
  return (
    <select
      className={cn(
        "select w-full",
        !value && "text-secondary-content/60",
        className
      )}
      value={value}
      {...props}
    >
      {placeholder && (
        <option value="" disabled className="text-gray-400">
          {placeholder}
        </option>
      )}
      {children}
    </select>
  );
}
