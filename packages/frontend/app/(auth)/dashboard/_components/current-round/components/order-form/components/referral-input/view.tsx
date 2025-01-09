"use client";

import React from "react";

import { Input } from "@/components/ui/input";
import { useProfileQueryData } from "@/utils/hooks/queries";
import ArrowEnterIcon from "@/assets/icons/arrow-enter.svg";
import { useReferralCodeStore } from "@/app/(auth)/dashboard/store";

export function ReferralInput({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  const { data } = useProfileQueryData();
  const { value, valueChanged } = useReferralCodeStore();

  return (
    <div className={className}>
      <p className="text-[14px] leading-[1.25] text-start flex items-center gap-1 className mb-2 text-base-525/80">
        Referral code <span className="text-primary/40">(optional)</span>
      </p>
      <Input
        disabled={!data || !!data.referredBy}
        className="mb-0"
        value={data?.referredBy || value}
        {...(!data?.referredBy && {
          onChange: (e) => valueChanged(e.target.value),
        })}
        placeholder="Paste code here"
        elementEnd={<ArrowEnterIcon />}
        {...props}
      />
    </div>
  );
}
