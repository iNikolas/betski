import React from "react";

import { cn } from "@/utils/helpers";

export function CheckboxInput({
  className,
  children,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label
      className={cn(
        "flex items-center gap-2.5 cursor-pointer text-secondary-content/60 font-medium",
        className
      )}
    >
      <input
        type="checkbox"
        className="checkbox checkbox-primary size-[14px] rounded-full"
        {...props}
      />
      <span className="label-text">{children}</span>
    </label>
  );
}
