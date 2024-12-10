"use client";

import React from "react";
import Image from "next/image";

import { RadioInput } from "@/components/ui/radio-input";
import { useCurrencyTypeStore } from "@/app/(auth)/dashboard/store";
import { useCurrenciesListDataQuery } from "@/utils/hooks/queries";

import { batchList } from "./utils/helpers";
import { CurrencyTypeSkeleton } from "../currency-type-skeleton";

export function CurrencyType() {
  const { data } = useCurrenciesListDataQuery();
  const { id, typeChanged } = useCurrencyTypeStore();

  React.useEffect(() => {
    if (data && (!id || !data.find((currency) => currency.id === id))) {
      typeChanged(data[0].id);
    }
  }, [id, data, typeChanged]);

  return data
    ? batchList(data).map((batch) => (
        <div
          key={batch.reduce(
            (acc, val) => `${acc}${acc ? "_" : ""}${val.id}`,
            ""
          )}
          className="flex gap-2 w-full mb-2"
        >
          {batch.map((currency) => (
            <RadioInput
              key={currency.id}
              onChange={() => typeChanged(currency.id)}
              checked={id === currency.id}
              value={currency.id}
              name="currency"
            >
              <Image
                width={18}
                height={18}
                src={currency.img}
                alt={currency.name}
              />
              {currency.name.toUpperCase()}
            </RadioInput>
          ))}
        </div>
      ))
    : batchList(Array.from({ length: 6 })).map((batch, index) => (
        <div key={`${index}-row`} className="flex gap-2 w-full mb-2">
          {batch.map((_, i) => (
            <CurrencyTypeSkeleton key={`element-${i}-row-${index}`} />
          ))}
        </div>
      ));
}
