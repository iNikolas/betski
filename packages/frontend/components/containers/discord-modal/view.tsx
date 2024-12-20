"use client";

import React from "react";

import { cn } from "@/utils/helpers";
import { Modal } from "@/components/ui/modal";
import { useProfileDataSync } from "@/utils/hooks/user";
import { LinkDiscordButton } from "@/app/(auth)/profile/_components/link-discord-button";

import { useShow } from "./utils/hooks";
import { useFirstShowDiscordStore } from "./store";

export function DiscordModal({
  className,
  ...props
}: React.DialogHTMLAttributes<HTMLDialogElement>) {
  useProfileDataSync();

  const { firstShowChanged } = useFirstShowDiscordStore();

  const [show, setShow] = useShow();

  return (
    <Modal
      show={show}
      titleComponent={
        <h5 className="text-secondary-content text-[15px]">
          Connect Your Discord
        </h5>
      }
      onCloseHandler={() => {
        setShow(false);
        firstShowChanged(false);
      }}
      className={cn("", className)}
      {...props}
    >
      <div className="mb-4 flex justify-center">
        <LinkDiscordButton className="btn-accent" />
      </div>
      <p className="text-[10px] leading-[1.36] text-start">
        Connecting your Discord lets you see personalized stats for your
        wallets—both on the platform (Solana) and off the platform (Cardano). It
        also links your identity for leaderboards and enhances your profile with
        cross-platform achievements.
      </p>
    </Modal>
  );
}
