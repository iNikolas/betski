"use client";

import React from "react";

import { Input } from "@/components/ui/input";

import { Result } from "../result";
import { useRoiStore } from "./store";
import { InfoText } from "../info-text";
import { calculateTokenLaunchPrice } from "../../utils/helpers";

export function RoiView() {
  const { tokensAmount, tokenPrice, tokensAmountChanged, tokenPriceChanged } =
    useRoiStore();

  return (
    <>
      <Input
        value={tokensAmount}
        onChange={(e) => tokensAmountChanged(e.target.value)}
        className="mb-3"
        placeholder="Enter how many BETSKI tokens you have"
      >
        BETSKI
      </Input>
      <Input
        value={tokenPrice}
        onChange={(e) => tokenPriceChanged(e.target.value)}
        className="mb-2"
        placeholder="USD Amont"
      >
        $
      </Input>
      <InfoText>
        Input the amount of $BETSKI tokens to see how much your $BETSKI will be
        worth at launch price
      </InfoText>
      <Result
        value={
          !!tokensAmount && tokenPrice
            ? `$${calculateTokenLaunchPrice(Number.parseFloat(tokensAmount), Number.parseFloat(tokenPrice)).toLocaleString()}`
            : null
        }
      >
        Launch Price
      </Result>
    </>
  );
}
