"use client";

import React from "react";

import { usePrivy } from "@privy-io/react-auth";
import { cn, shortenWalletAddress } from "@/utils/helpers";

import CopyFillIcon from "@/assets/icons/copy-fill.svg";

export function WalletAddress({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  const { user } = usePrivy();

  const address = user?.wallet?.address;

  return (
    <p
      className={cn(
        "text-[14px] font-medium text-primary/60 flex gap-1.5 max-w-max",
        className
      )}
      {...props}
    >
      <span className={cn(!user && "skeleton w-[74px] h-[18px]")}>
        {address && shortenWalletAddress(address)}
      </span>
      <CopyFillIcon />
    </p>
  );
}
