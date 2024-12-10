import React from "react";

import { cn } from "@/utils/helpers";

export function CurrencyTypeSkeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("skeleton h-[37px] w-full rounded-md", className)}
      {...props}
    />
  );
}
