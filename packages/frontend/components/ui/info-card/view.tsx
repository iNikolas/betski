import React from "react";
import Image from "next/image";

import { cn } from "@/utils/helpers";

import patternImage from "@/assets/backgrounds/pattern.svg?url";
import BackdropBlur from "@/assets/backgrounds/backdrop-blur.svg";

import { ContentCardProps } from "./types";

export function InfoCard({
  className,
  infoTitle,
  titleColourTheme,
  children,
  ...props
}: ContentCardProps) {
  return (
    <section
      className={cn(
        "rounded-b-[5px] rounded-t-lg overflow-hidden w-full bg-base-300",
        className
      )}
      {...props}
    >
      <div
        className="relative rounded-lg min-h-[37px] w-full flex items-center justify-center overflow-hidden"
        style={{ color: titleColourTheme }}
      >
        <div className="absolute inset-0 rounded-lg bg-base-gradient-fade" />
        <div
          style={{ backgroundColor: titleColourTheme }}
          className="absolute inset-[1.5px] rounded-lg opacity-20"
        />
        {Array.from({ length: 2 }).map((_, index) => (
          <BackdropBlur
            key={index}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 scale-[4] invert"
          />
        ))}
        <Image
          className="absolute top-0 left-0 w-full scale-150"
          src={patternImage}
          alt="pattern"
        />
        {infoTitle}
      </div>
      <div className="flex items-center justify-center text-secondary-content/60 text-[17px] leading-[1.176] min-h-[50px]">
        {children}
      </div>
    </section>
  );
}
