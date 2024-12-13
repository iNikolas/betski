"use client";

import React from "react";

import { Input } from "@/components/ui/input";
import { dividentTokenPrice } from "@/config/constants";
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
        onChange={(e) => deposutValueChanged(e.target.value)}
        className="mb-2"
        placeholder="Enter amount of $BETSKI tokens"
      />
      <InfoText>
        Input the amount of $BETSKI tokens to calculate the amount of USD
        Dividends you will get over the course of 5 years
      </InfoText>
      <Result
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
