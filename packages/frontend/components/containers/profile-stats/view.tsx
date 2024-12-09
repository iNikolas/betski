import React from "react";

import { cn } from "@/utils/helpers";
import { ContentCard } from "@/components/ui/content-card";

import GaugeIcon from "@/assets/icons/gauge.svg";
import WalletIcon from "@/assets/icons/wallet.svg";

import { MainContent } from "./components/main-content";
import { TokensValue } from "./components/tokens-value";
import { TokenPriceDollarsValue } from "./components/token-price-dollars-value";

export function ProfileStats({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  return (
    <section
      className={cn("flex gap-[14px] flex-col sm:flex-row", className)}
      {...props}
    >
      <ContentCard contentTitle={<h5>Total BETSKI balance</h5>}>
        <MainContent Icon={WalletIcon}>
          <TokensValue />
        </MainContent>
      </ContentCard>
      <ContentCard contentTitle={<h5>Your Betski token worth at launch</h5>}>
        <MainContent Icon={GaugeIcon}>
          <TokenPriceDollarsValue />
        </MainContent>
      </ContentCard>
    </section>
  );
}
