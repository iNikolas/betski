import React from "react";

import { cn } from "@/utils/helpers";
import { ContentCard } from "@/components/ui/content-card";

export function LiveUpdatesTable({
  className,
}: React.TableHTMLAttributes<HTMLTableElement>) {
  return (
    <ContentCard
      className={cn("max-w-[580px] max-lg:mx-auto max-h-max", className)}
      contentTitle={
        <div className="w-full flex items-center justify-between">
          <h5>Live updates:</h5>
          <p className="text-primary/40 text-[14px] leading-[1.25]">
            Last 30 activities
          </p>
        </div>
      }
    ></ContentCard>
  );
}
