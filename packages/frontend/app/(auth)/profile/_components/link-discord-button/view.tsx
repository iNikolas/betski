"use client";

import React from "react";
import { usePrivy } from "@privy-io/react-auth";

import { cn } from "@/utils/helpers";

import DiscordLogo from "@/assets/logos/discord.svg";

export function LinkDiscordButton({
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { linkDiscord, user } = usePrivy();

  return user?.discord ? null : (
    <button
      className={cn("btn", className)}
      type="button"
      {...props}
      onClick={linkDiscord}
    >
      Link <DiscordLogo />
    </button>
  );
}
