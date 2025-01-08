import React from "react";

import { BlurCard } from "@/components/ui/blur-card";
import { ContentCard } from "@/components/ui/content-card";

import { SortType } from "./_components/sort-type";
import { CopyButton } from "./_components/copy-button";
import { ReferralCode } from "./_components/referral-code";
import { ReferralStats } from "./_components/referral-stats";
import { PurchasedHistoryTable } from "./_components/purchased-history-table";

export default function Page() {
  return (
    <div className="pt-[49px] xs:pt-[42px] pb-[103px] xs:pb-[99px] lg:pb-[112px] max-w-[810px] mx-auto">
      <h3 className="mb-[26px]">Your Referrals</h3>
      <ReferralStats className="mb-3" />
      <BlurCard className="p-6 mb-[22px]">
        <div className="flex justify-between items-center gap-2 relative z-10 mb-4">
          <h5 className="text-base-525/40 text-start truncate">
            Your Referral Code
          </h5>
          <CopyButton className="xs:hidden" />
        </div>
        <ReferralCode />
      </BlurCard>
      <ContentCard
        contentTitle={
          <div className="w-full flex items-center justify-between">
            <h5>Purchased history</h5>
            <SortType />
          </div>
        }
      >
        <PurchasedHistoryTable />
      </ContentCard>
    </div>
  );
}
