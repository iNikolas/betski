"use client";

import React from "react";

import { cn } from "@/utils/helpers";
import { useWidth } from "@/utils/hooks";

import { Bar } from "./components/bar";
import FlagIcon from "./assets/flag.svg";
import { getBarSize } from "./utils/helpers";
import { useBarsFillingPercentages } from "./utils/hooks";

export function ProgressBar({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  const target = React.useRef<HTMLDivElement | null>(null);

  const width = useWidth(target);
  const numBars = Math.floor(width / getBarSize(width));

  const barsFillingPercentages = useBarsFillingPercentages({ width, numBars });

  return (
    <section
      className={cn("p-1.5 pr-4 xs:pt-[11px] relative bg-base-300", className)}
      {...props}
    >
      <div ref={target} className="w-full flex gap-0.5">
        {barsFillingPercentages.map((fillPercentage, index) => (
          <Bar
            key={index}
            style={{ width: width / numBars }}
            fillPercentage={fillPercentage}
          />
        ))}
      </div>
      <FlagIcon className="absolute right-[5px] top-1/2 -translate-y-1/3" />
    </section>
  );
}
