"use client";

import React from "react";
import Image from "next/image";

import { currencyTypes } from "@/config/constants";
import usdtLogoImage from "@/assets/logos/usdt.svg?url";
import { RadioInput } from "@/components/ui/radio-input";
import etherumLogoImage from "@/assets/logos/ethereum.svg?url";
import { useCurrencyTypeStore } from "@/app/(auth)/dashboard/store";
import binanceCoinLogoImage from "@/assets/logos/binance-coin.svg?url";
import { useCurrenciesListDataQuery } from "@/utils/hooks/queries";

export function CurrencyType() {
  const { data } = useCurrenciesListDataQuery();
  const { type, typeChanged } = useCurrencyTypeStore();

  console.log(data);

  return (
    <>
      <div className="flex gap-2 w-full mb-2">
        <RadioInput
          onChange={() => typeChanged(currencyTypes.eth)}
          checked={type === currencyTypes.eth}
          value={currencyTypes.eth}
          name="currency"
        >
          <Image src={etherumLogoImage} alt="etherum logo" />
          ETH
        </RadioInput>
        <RadioInput
          onChange={() => typeChanged(currencyTypes.usdt)}
          checked={type === currencyTypes.usdt}
          value={currencyTypes.usdt}
          name="currency"
        >
          <Image src={usdtLogoImage} alt="usdt logo" />
          USDT
        </RadioInput>
        <RadioInput
          onChange={() => typeChanged(currencyTypes.bnb)}
          checked={type === currencyTypes.bnb}
          value={currencyTypes.bnb}
          name="currency"
        >
          <Image src={binanceCoinLogoImage} alt="binance coin logo" />
          BNB
        </RadioInput>
      </div>
      <RadioInput
        onChange={() => typeChanged(currencyTypes.other)}
        checked={type === currencyTypes.other}
        value={currencyTypes.other}
        className="[&_img]:h-3 [&_img]:w-auto mb-6"
        name="currency"
      >
        <Image src={etherumLogoImage} alt="etherum logo" />
        <Image src={usdtLogoImage} alt="usdt logo" />
        <Image src={binanceCoinLogoImage} alt="binance coin logo" />
        Other cryptos
      </RadioInput>
    </>
  );
}
