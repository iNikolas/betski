"use client";

import React from "react";

import { cn } from "@/utils/helpers";
import {
  useAmountValueStore,
  useCurrencyTypeStore,
} from "@/app/(auth)/dashboard/store";
import { Input } from "@/components/ui/input";
import { useCurrenciesListDataQuery } from "@/utils/hooks/queries";

export function AmountInput({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  const { value, valueChanged } = useAmountValueStore();
  const { data } = useCurrenciesListDataQuery();
  const { id } = useCurrencyTypeStore();

  return (
    <div className={className}>
      <Input
        value={value ? value.toLocaleString() : ""}
        onChange={(e) => valueChanged(e.target.value)}
        placeholder="Enter amount"
        {...props}
        elementEnd={<button type="button">MAX</button>}
      >
        <span className={cn(!data && "skeleton h-[15px] w-[30px]")}>
          {data?.find((currency) => currency.id === id)?.name.toUpperCase()}
        </span>
      </Input>
      <p className="text-[14px] text-primary/40 leading-[1.25] text-start">
        Min. Amount to Purchase: 30 USD
      </p>
    </div>
  );
}
