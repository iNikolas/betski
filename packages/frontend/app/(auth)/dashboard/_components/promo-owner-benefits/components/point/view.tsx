import React from "react";

import { cn } from "@/utils/helpers";

export function Point({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "max-w-[223px] w-full xs:w-[223px] flex flex-col gap-4 items-center",
        className
      )}
      {...props}
    >
      <p className="text-primary text-[16px] leading-[1.25]">{children}</p>
      <div className="size-2.5 bg-primary rounded-full" />
    </div>
  );
}
