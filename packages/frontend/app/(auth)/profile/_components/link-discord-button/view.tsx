"use client";

import React from "react";
import { usePrivy } from "@privy-io/react-auth";

import { cn } from "@/utils/helpers";

import DiscordLogo from "@/assets/logos/discord.svg";
import { useProfileDataSync } from "@/utils/hooks/user";

export function LinkDiscordButton({
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { linkDiscord, user } = usePrivy();
  const { isPending } = useProfileDataSync();

  return user?.discord && !isPending ? null : (
    <button
      className={cn("btn", className)}
      type="button"
      {...props}
      disabled={isPending}
      onClick={linkDiscord}
    >
      {isPending ? <span className="loading" /> : "Link"} <DiscordLogo />
    </button>
  );
}
