import React from "react";

import { cn } from "@/utils/helpers";

export function Copyright({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn(
        "text-secondary-content/20 leading-[1.125] lg:leading-[1.429] font-medium text-start",
        className
      )}
      {...props}
    >
      © 2024 Betski. All rights reserved.
    </p>
  );
}
