"use client";

import React from "react";

import { cn } from "@/utils/helpers";
import {
  useAmountValueStore,
  useCurrencyTypeStore,
} from "@/app/(auth)/dashboard/store";
import { Input } from "@/components/ui/input";
import {
  useCurrenciesListDataQuery,
  useTokenPurchaseQueryData,
} from "@/utils/hooks/queries";

import { MaxButton } from "./components/max-button";

export function AmountInput({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  const { value, valueChanged } = useAmountValueStore();
  const { data } = useCurrenciesListDataQuery();
  const { id } = useCurrencyTypeStore();
  const { data: tokenData } = useTokenPurchaseQueryData();

  return (
    <div className={className}>
      <Input
        value={value ? value.toLocaleString() : ""}
        onChange={(e) => valueChanged(e.target.value)}
        placeholder="Enter USD amount"
        {...props}
        elementEnd={<MaxButton />}
      >
        <span className={cn(!data && "skeleton h-[15px] w-[30px]")}>
          {data?.find((currency) => currency.id === id)?.name.toUpperCase()}
        </span>
      </Input>
      <p className="text-[14px] text-primary/40 leading-[1.25] text-start flex items-center gap-1">
        Min. Amount to Purchase:
        <span
          className={cn(!tokenData && "skeleton h-[14px] w-[50px]")}
        >{`${tokenData?.purchaseThresholdUSD} USD`}</span>
      </p>
    </div>
  );
}
