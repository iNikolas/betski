import React from "react";
import Image from "next/image";

import { cn } from "@/utils/helpers";

import blurImage from "@/assets/backgrounds/blur.svg?url";
import patternImage from "@/assets/backgrounds/pattern.svg?url";

export function BlurCard({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  return (
    <div
      className={cn(
        "rounded-lg overflow-hidden border border-secondary-content/10 bg-base-180 relative",
        className
      )}
      {...props}
    >
      <Image
        src={blurImage}
        alt="blur"
        className="absolute inset-0 w-full xs:h-auto max-xs:object-fit"
      />
      <Image
        src={patternImage}
        alt="pattern"
        className="absolute inset-0 w-full h-full xs:h-auto max-xs:object-fit blur-card__pattern"
      />
      {children}
    </div>
  );
}
