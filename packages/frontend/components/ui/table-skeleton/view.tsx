import React from "react";

import { cn } from "@/utils/helpers";

export function TableSkeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={cn("skeleton h-[14px] my-[1.75px]", className)} {...props} />
  );
}
