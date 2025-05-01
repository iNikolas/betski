"use client";

import React from "react";

import {
  dividentTokenPrice,
  maxTokensAmountInputValue,
} from "@/config/constants";
import { Input } from "@/components/ui/input";
import { limitNumericInput } from "@/utils/helpers";
import { useTokenPurchaseQueryData } from "@/utils/hooks/queries";

import { Result } from "../result";
import { InfoText } from "../info-text";
import { useDividentsStore } from "./store";
import { calculateRevenue } from "../../utils/helpers";

export function DividentsView() {
  const { data } = useTokenPurchaseQueryData();
  const { depositValue, deposutValueChanged } = useDividentsStore();

  return (
    <>
      <Input
        value={depositValue}
        onChange={(e) =>
          deposutValueChanged(
            limitNumericInput(e.target.value, {
              maxValue: maxTokensAmountInputValue,
            })
          )
        }
        className="mb-2"
        placeholder="Enter amount of $BETSKI tokens"
      />
      <InfoText>
        Input the amount of $BETSKI tokens to calculate the amount of USD
        Dividends you will get over the course of 2 years
      </InfoText>
      <Result
        extra={
          <span className="text-[10px] opacity-50">
            Projected 2 year Revenue Dividends (5 Year Total)
          </span>
        }
        isLoading={!data}
        value={
          depositValue && !!data
            ? `$${calculateRevenue(
                Number.parseFloat(depositValue),
                dividentTokenPrice
              ).toLocaleString()} USD`
            : null
        }
      >
        Revenue Dividents
      </Result>
    </>
  );
}
