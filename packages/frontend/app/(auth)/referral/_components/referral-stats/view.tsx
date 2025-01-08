import React from "react";

import { cn } from "@/utils/helpers";
import { ContentCard } from "@/components/ui/content-card";

import BetskiCoinIcon from "@/assets/icons/betski-coin.svg";
import PersonsGroupIcon from "@/assets/icons/persons-group.svg";
import { CardContent } from "@/components/containers/card-content";

import { ReferralsAmount } from "./components/referrals-amount";
import { EarnedAmount } from "./components/earned-amount";

export function ReferralStats({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  return (
    <section
      className={cn("flex gap-[14px] flex-col sm:flex-row", className)}
      {...props}
    >
      <ContentCard contentTitle={<h5>Total</h5>}>
        <CardContent Icon={PersonsGroupIcon}>
          <ReferralsAmount />
        </CardContent>
      </ContentCard>
      <ContentCard contentTitle={<h5>Amount earned</h5>}>
        <CardContent Icon={BetskiCoinIcon}>
          <EarnedAmount />
        </CardContent>
      </ContentCard>
    </section>
  );
}
