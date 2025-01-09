"use client";

import React from "react";

import { cn } from "@/utils/helpers";
import { buyTokenElementId } from "@/config/navigation";
import { useBuyTokensMutation } from "@/utils/hooks/mutations";

import { TotalWorth } from "./components/total-worth";
import { AmountInput } from "./components/amount-input";
import { CurrencyType } from "./components/currency-type";
import { SubmitButton } from "./components/submit-button";
import { AgreeCheckbox } from "./components/agree-checkbox";
import { ReferralInput } from "./components/referral-input";

export function OrderForm({
  className,
  ...props
}: React.FormHTMLAttributes<HTMLFormElement>) {
  const { mutate, isPending } = useBuyTokensMutation();

  return (
    <form
      id={buyTokenElementId}
      onSubmit={(e) => {
        e.preventDefault();
        mutate({ skipWaitingOrders: false });
      }}
      className={cn("", className)}
      {...props}
    >
      <CurrencyType />
      <AmountInput className="mb-6 mt-4" />
      <ReferralInput className="mb-8" />
      <p className="leading-[1.25] text-[14px] text-primary/80 mb-3">
        Total worth <TotalWorth />
      </p>
      <SubmitButton isLoading={isPending} />
      <AgreeCheckbox className="mt-1 mx-auto max-w-max" />
    </form>
  );
}
