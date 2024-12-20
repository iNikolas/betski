"use client";

import React from "react";
import { usePrivy } from "@privy-io/react-auth";

import { cn } from "@/utils/helpers";

import DiscordLogo from "@/assets/logos/discord.svg";
import { useProfileQueryData } from "@/utils/hooks/queries";
import { useUpdateProfileMutation } from "@/utils/hooks/mutations";

export function LinkDiscordButton({
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { linkDiscord, user } = usePrivy();
  const { data } = useProfileQueryData();
  const { mutate, isPending } = useUpdateProfileMutation();

  React.useEffect(() => {
    if (user && data && user.discord?.username && !data.discordAccount) {
      mutate();
    }
  }, [data, mutate, user]);

  return user?.discord ? null : (
    <button
      className={cn(
        "btn btn-ghost p-0 min-h-0 hover:bg-transparent ml-auto",
        className
      )}
      type="button"
      {...props}
      disabled={isPending}
      onClick={linkDiscord}
    >
      {isPending ? <span className="loading" /> : "Link"} <DiscordLogo />
    </button>
  );
}
