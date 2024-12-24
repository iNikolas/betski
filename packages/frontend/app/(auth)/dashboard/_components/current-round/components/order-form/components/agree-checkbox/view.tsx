"use client";

import React from "react";
import Link from "next/link";
import { usePrivy } from "@privy-io/react-auth";

import { cn } from "@/utils/helpers";
import {
  useAgreeTermsCheckedStore,
  useShowAgreeTermsCheckboxStore,
} from "@/app/(auth)/dashboard/store";
import { routes } from "@/config/navigation";

export function AgreeCheckbox({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  const { user } = usePrivy();

  const { value, valueChanged } = useAgreeTermsCheckedStore();
  const { value: show, userId } = useShowAgreeTermsCheckboxStore();

  return user?.wallet?.address === userId && !show ? null : (
    <div className={cn("flex gap-1", className)}>
      <input
        checked={value}
        onChange={(e) => valueChanged(e.target.checked)}
        type="checkbox"
        className="checkbox checkbox-primary checkbox-xs"
        {...props}
      />
      <p className="text-[12px] opacity-50">
        Agree{" "}
        <Link className="link" href={routes.termsAndConditions} target="_blank">
          Terms and conditions
        </Link>
      </p>
    </div>
  );
}
