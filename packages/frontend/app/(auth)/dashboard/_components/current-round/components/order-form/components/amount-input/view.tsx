"use client";

import React from "react";

import {
  useAmountValueStore,
  useCurrencyTypeStore,
} from "@/app/(auth)/dashboard/store";
import { Input } from "@/components/ui/input";

export function AmountInput({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  const { value, valueChanged } = useAmountValueStore();
  const { type } = useCurrencyTypeStore();

  return (
    <div className={className}>
      <Input
        value={value ? value.toLocaleString() : ""}
        onChange={(e) => valueChanged(e.target.value)}
        placeholder="Enter amount"
        {...props}
        elementEnd={<button type="button">MAX</button>}
      >
        {type.toUpperCase()}
      </Input>
      <p className="text-[14px] text-primary/40 leading-[1.25] text-start">
        Min. Amount to Purchase: 0.0028 ETH
      </p>
    </div>
  );
}
