"use client";

import React from "react";

import { Input } from "@/components/ui/input";
import { limitNumericInput } from "@/utils/helpers";
import { maxTokensAmountInputValue } from "@/config/constants";

import { Result } from "../result";
import { useRoiStore } from "./store";
import { InfoText } from "../info-text";
import { calculateTokenLaunchPrice } from "../../utils/helpers";

export function RoiView() {
  const { tokensAmount, tokenPrice, tokensAmountChanged } = useRoiStore();

  return (
    <>
      <Input
        value={tokensAmount}
        onChange={(e) =>
          tokensAmountChanged(
            limitNumericInput(e.target.value, {
              maxValue: maxTokensAmountInputValue,
            })
          )
        }
        className="mb-3"
        placeholder="Enter how many BETSKI tokens you have"
      >
        BETSKI
      </Input>
      <Input
        value={tokenPrice}
        readOnly
        className="mb-2"
        placeholder="USD Amont"
      >
        Launch Price $
      </Input>
      <InfoText>
        Input the amount of $BETSKI tokens to see how much your $BETSKI will be
        worth at launch price
      </InfoText>
      <Result
        value={
          !!tokensAmount && !!tokenPrice
            ? `$${calculateTokenLaunchPrice(
                Number.parseFloat(tokensAmount),
                Number.parseFloat(tokenPrice)
              ).toLocaleString()}`
            : null
        }
      >
        <span className="hidden 3xs:inline">Your $BETSKI worth at launch</span>
        <span className="3xs:hidden">Launch price</span>
      </Result>
    </>
  );
}
