import React from "react";

import { cn } from "@/utils/helpers";

export function Divider({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("h-[17px] border-l border-primary/15", className)}
      {...props}
    />
  );
}
