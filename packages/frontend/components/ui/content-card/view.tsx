import React from "react";

import { cn } from "@/utils/helpers";
import { ContentCardProps } from "./types";

export function ContentCard({
  className,
  contentTitle,
  children,
  ...props
}: ContentCardProps) {
  return (
    <section
      className={cn(
        "border border-secondary-content/10 rounded-lg overflow-hidden w-full",
        className
      )}
      {...props}
    >
      <div className="bg-base-150 min-h-[42px] w-full flex items-center justify-center px-[18px]">
        {contentTitle}
      </div>
      {children}
    </section>
  );
}
