import React from "react";

import { cn } from "@/utils/helpers";

export function Flex({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "flex flex-col gap-y-[52px] gap-x-16 items-center relative",
        className
      )}
      {...props}
    />
  );
}
