import React from "react";
import Link from "next/link";

import { cn } from "@/utils/helpers";
import LogoIcon from "@/assets/logo.svg";
import { routes } from "@/config/navigation";

export function Logo({
  className,
  ...props
}: React.HTMLAttributes<HTMLAnchorElement>) {
  return (
    <Link
      href={routes.dashboard}
      className={cn("block mt-2 mb-[9px] mx-2.5", className)}
      {...props}
    >
      <LogoIcon />
    </Link>
  );
}
