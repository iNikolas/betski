"use client";

import { cn } from "@/utils/helpers";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

export function Item({
  className,
  href,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const pathname = usePathname();

  if (!href) {
    throw new Error("Navigation Item must have href attribute");
  }

  return (
    <Link
      href={href}
      className={cn(
        "transition-all",
        pathname.includes(href) && "text-secondary-content",
        className
      )}
      {...(!href.startsWith("/") && { target: "_blank" })}
      {...props}
    />
  );
}
