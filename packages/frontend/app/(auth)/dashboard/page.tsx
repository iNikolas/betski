import React from "react";

import { ProfileStats } from "@/components/containers/profile-stats";

import { IntroCard } from "./_components/intro-card";
import { Calculator } from "./_components/calculator";
import { CurrentRound } from "./_components/current-round";
import { LiveUpdatesTable } from "./_components/live-updates-table";
import { PromoOwnerBenefits } from "./_components/promo-owner-benefits";

export default function Page() {
  return (
    <div className="pt-[42px] xs:pt-[35px] pb-[161px] xs:pb-[162px] lg:pb-[168px] max-w-content mx-auto">
      <IntroCard className="mb-[22px]" />
      <ProfileStats className="mb-8" />
      <div className="lg:flex gap-[14px] mb-[120px] lg:mb-20">
        <div>
          <CurrentRound className="mb-4" />
          <Calculator className="mb-8 xs:mb-[39px] lg:mb-0" />
        </div>
        <LiveUpdatesTable />
      </div>
      <PromoOwnerBenefits />
    </div>
  );
}
