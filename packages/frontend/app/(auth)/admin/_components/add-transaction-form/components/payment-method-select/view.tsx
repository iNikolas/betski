"use client";

import React from "react";
import Image from "next/image";

import { cn } from "@/utils/helpers";
import { Select } from "@/components/ui/select";
import { usePaymentMethodStore } from "@/app/(auth)/admin/store";
import { useCurrenciesListDataQuery } from "@/utils/hooks/queries";

export function PaymentMethodSelect({
  className,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  const { value, valueChanged } = usePaymentMethodStore();
  const { data: currencies } = useCurrenciesListDataQuery();

  const selected = currencies?.find((currency) => currency.id === value);
  return (
    <div className="relative">
      {selected && (
        <Image
          className="z-20 absolute left-[14px] top-1/2 -translate-y-1/2"
          width={18}
          height={18}
          src={selected.img}
          alt={selected.name}
        />
      )}
      <Select
        value={value}
        onChange={(e) => valueChanged(e.target.value)}
        className={cn("min-h-[50px]", selected && "pl-[42px]", className)}
        placeholder="Payment Method"
        {...props}
      >
        {currencies?.map((currency) => (
          <option
            className="flex items-center gap-2"
            key={currency.id}
            value={currency.id}
          >
            {currency.name}
          </option>
        ))}
      </Select>
    </div>
  );
}
