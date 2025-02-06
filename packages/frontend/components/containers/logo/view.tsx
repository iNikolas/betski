"use client";

import React from "react";
import Link from "next/link";
import { usePrivy } from "@privy-io/react-auth";

import { cn } from "@/utils/helpers";
import LogoIcon from "@/assets/logo.svg";
import { routes } from "@/config/navigation";
import { userRoles } from "@/config/constants";

import { LogoProps } from "./types";

export function Logo({ className, showCaption = false, ...props }: LogoProps) {
  const { ready, user } = usePrivy();

  const isAdmin = user?.customMetadata?.role === userRoles.admin;

  return (
    <Link
      href={isAdmin ? routes.admin : routes.dashboard}
      className={cn("block max-w-max", className)}
      {...props}
    >
      <LogoIcon />
      {ready && showCaption && isAdmin && (
        <h4 className="text-success font-medium text-[12px] leading-[1.25] text-start">
          ADMIN
        </h4>
      )}
    </Link>
  );
}
