"use client";

import React from "react";
import { useLogin } from "@privy-io/react-auth";

import { cn } from "@/utils/helpers";

export function LoginButton({
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { login } = useLogin();
  return (
    <button
      className={cn("btn btn-primary", className)}
      type="button"
      onClick={login}
      {...props}
    >
      Connect Wallet
    </button>
  );
}
