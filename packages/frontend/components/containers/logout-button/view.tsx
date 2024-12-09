"use client";

import React from "react";
import { usePrivy } from "@privy-io/react-auth";

import { cn } from "@/utils/helpers";

import ArrowExitIcon from "@/assets/icons/arrow-exit.svg";

export function LogoutButton({
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { logout } = usePrivy();
  return (
    <button
      type="button"
      className={cn(
        "flex items-center max-w-max gap-1 text-primary/40 text-[14px] leading-[1.25]",
        className
      )}
      onClick={logout}
      {...props}
    >
      Logout <ArrowExitIcon />
    </button>
  );
}
