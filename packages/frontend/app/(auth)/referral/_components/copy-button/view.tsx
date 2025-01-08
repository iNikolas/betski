"use client";

import React from "react";

import CopyFillIcon from "@/assets/icons/copy-fill.svg";
import { cn, showSuccessMessage } from "@/utils/helpers";
import { useProfileQueryData } from "@/utils/hooks/queries";

export function CopyButton({
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { data } = useProfileQueryData();
  return (
    <button
      className={cn(
        "btn bg-base-150 min-h-[33px] px-2.5 rounded-md text-secondary-content/60 text-[12px] leading-[1.25] font-normal xs:text-[13px]",
        className
      )}
      type="button"
      onClick={() => {
        navigator.clipboard.writeText(data?.referralCode ?? "");
        showSuccessMessage("Referral code copied");
      }}
      {...props}
    >
      Copy <CopyFillIcon className="[&_path]:fill-secondary-content" />
    </button>
  );
}
