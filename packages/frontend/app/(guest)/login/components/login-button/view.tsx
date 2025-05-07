"use client";

import React from "react";

import { cn } from "@/utils/helpers";
import { useLogin } from "@/utils/hooks/auth";

export function LoginButton({
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const login = useLogin();
  return (
    <button
      className={cn("btn btn-primary", className)}
      type="button"
      onClick={login}
      {...props}
    >
      Login: Email or Wallet
    </button>
  );
}
