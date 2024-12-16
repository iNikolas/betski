"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/utils/helpers";
import { useNavbarOpenStore } from "@/components/containers/header/store";

export function Item({
  className,
  href,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const { stateChanged } = useNavbarOpenStore();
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
      onClick={() => stateChanged(false)}
      {...(!href.startsWith("/") && { target: "_blank" })}
      {...props}
    />
  );
}
