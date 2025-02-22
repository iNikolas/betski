"use client";

import React from "react";
import { useRouter } from "next/navigation";

import { cn } from "@/utils/helpers";
import { routes } from "@/config/navigation";

export function HomeButton({
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const router = useRouter();
  return (
    <button
      onClick={() => router.push(routes.home)}
      className={cn("btn btn-secondary sm:-order-1", className)}
      type="button"
      {...props}
    >
      Go home
    </button>
  );
}
