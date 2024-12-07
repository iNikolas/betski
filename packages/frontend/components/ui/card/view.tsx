import React from "react";
import Image from "next/image";

import { cn } from "@/utils/helpers";
import patternImage from "@/assets/backgrounds/pattern.svg?url";

import blurImage from "./assets/blur.svg?url";

export function Card({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  return (
    <section
      className={cn(
        "relative flex flex-col items-center pt-11 pb-[46px] px-3.5 w-full overflow-hidden rounded-[11px]",
        className
      )}
      {...props}
    >
      <div className="absolute inset-0 bg-secondary-semitransparent-gradient -z-20" />
      <div className="absolute inset-[1.5px] bg-base-200 -z-20 rounded-[11px]" />
      <Image
        src={blurImage}
        alt="backgroundblur"
        className="absolute top-0 left-0 w-full h-full -z-10 object-cover"
      />
      <Image
        src={patternImage}
        alt="background pattern"
        className="absolute top-0 left-0 w-full h-auto -z-10"
      />
      {children}
    </section>
  );
}
