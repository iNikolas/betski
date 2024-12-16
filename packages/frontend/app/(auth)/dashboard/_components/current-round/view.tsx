import React from "react";

import { palette } from "@/theme";
import { cn } from "@/utils/helpers";
import { InfoCard } from "@/components/ui/info-card";

import ArrowRightBoldIcon from "@/assets/icons/arrow-right-bold.svg";

import { Progress } from "./components/progress";
import { OrderForm } from "./components/order-form";
import { CurrentSeed } from "./components/current-seed";
import { RemainingText } from "./components/remaining-text";
import { TokenSoldValue } from "./components/token-sold-value";
import { TotalSalesValue } from "./components/total-sales-value";
import { TokenPriceValue } from "./components/token-price-value";

export function CurrentRound({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  return (
    <section
      className={cn(
        "border border-secondary-content/10 rounded-lg overflow-hidden w-full max-w-[588px] max-lg:mx-auto",
        className
      )}
      {...props}
    >
      <div className="bg-base-150 px-[18px] pb-4 border-b border-secondary-content/10">
        <div className="pt-3 pb-4 flex justify-between">
          <h5 className="text-start">Current round:</h5> <CurrentSeed />
        </div>
        <div className="flex flex-col xs:flex-row gap-3 mb-3">
          <InfoCard
            titleColourTheme={palette.success}
            infoTitle="Total BETSKI token Sold"
          >
            <TokenSoldValue />
          </InfoCard>
          <InfoCard
            titleColourTheme={palette.primary}
            infoTitle="Total token Sales"
          >
            <TotalSalesValue />
          </InfoCard>
        </div>
        <div className="bg-base-300 rounded-md p-3 pb-4">
          <div className="flex justify-between text-[14px] leading-[1.25]">
            <p className="text-primary">Remaining</p>
            <RemainingText />
          </div>
          <div className="flex items-center gap-0.5 my-[11px] ">
            <Progress />
            <ArrowRightBoldIcon />
          </div>
          <div className="[&>p]:flex [&>p]:gap-1.5 [&>p]:items-center [&>p]:text-primary/80 [&>p]:text-[14px] w-full relative">
            <p>
              1 BETSKI: <TokenPriceValue />
            </p>
            <p className="absolute z-10 top-1/2 right-0 -translate-y-1/2">
              Next Round: <TokenPriceValue>0.038</TokenPriceValue>
            </p>
          </div>
        </div>
      </div>
      <div className="p-[18px] pb-8 bg-base-180">
        <OrderForm />
      </div>
    </section>
  );
}
