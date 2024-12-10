import React from "react";

import { cn } from "@/utils/helpers";

export function DashedLine({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "absolute border-dashed border-primary/10",
        className
      )}
      {...props}
    />
  );
}
