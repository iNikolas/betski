import React from "react";
import Image from "next/image";

import { cn } from "@/utils/helpers";

import { ProfileStatsProps } from "./types";
import backdropBlurImage from "@/assets/backgrounds/backdrop-blur.svg?url";

export function CardContent({
  className,
  children,
  Icon,
  ...props
}: ProfileStatsProps) {
  return (
    <p
      className={cn(
        "pt-[22px] pb-[34px] text-primary text-[32px] font-semibold flex items-center justify-center gap-[9px] bg-base-180",
        className
      )}
      {...props}
    >
      {children}
      <span className="relative">
        <Image
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-[3]"
          src={backdropBlurImage}
          alt="backdrop"
        />
        <Icon />
      </span>
    </p>
  );
}
