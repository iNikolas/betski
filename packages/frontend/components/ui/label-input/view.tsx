import React from "react";

import { cn } from "@/utils/helpers";

export function LabelInput({
  className,
  children,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={cn("flex flex-col gap-2", className)}>
      <span className="text-base-525/80 text-[14px] leading-[1.25]">
        {children}
      </span>
      <input type="text" className="input input-bordered w-full" {...props} />
    </label>
  );
}
