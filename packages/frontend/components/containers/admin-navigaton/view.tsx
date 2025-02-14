"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/utils/helpers";
import { routes } from "@/config/navigation";

export function AdminNavigation({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  const pathname = usePathname();

  return (
    <nav
      className={cn(
        "mb-4 mx-auto flex justify-center gap-4 [&_.active]:text-primary [&_.active]:font-bold",
        className
      )}
      {...props}
    >
      <Link
        href={routes.admin}
        className={cn(pathname === routes.admin && "active")}
      >
        Main Page
      </Link>
      <Link
        href={routes.promo}
        className={cn(pathname === routes.promo && "active")}
      >
        Promo Page
      </Link>
    </nav>
  );
}
