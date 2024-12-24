import React from "react";

import { BlurCard } from "@/components/ui/blur-card";
import { ContentCard } from "@/components/ui/content-card";
import { ProfileStats } from "@/components/containers/profile-stats";
import { LogoutButton } from "@/components/containers/logout-button";
import { WalletAddress } from "@/components/containers/wallet-address";

import { SortType } from "./_components/sort-type";
import { AllTimeTokens } from "./_components/all-time-tokens";
import { PurchasedHistoryTable } from "./_components/purchased-history-table";
import { LinkDiscordButton } from "./_components/link-discord-button";

export default function Page() {
  return (
    <div className="pt-[49px] xs:pt-[42px] pb-[103px] xs:pb-[99px] lg:pb-[112px] max-w-[810px] mx-auto">
      <div className="flex flex-col xs:flex-row xs:justify-between gap-3 items-center">
        <div>
          <WalletAddress />
          <LinkDiscordButton className="btn-ghost p-0 min-h-0 hover:bg-transparent ml-auto flex mx-auto xs:hidden" />
        </div>
        <h3 className="xs:order-1">Your profile</h3>
        <LogoutButton className="max-xs:hidden order-2" />
      </div>
      <div className="mb-[26px]">
        <LinkDiscordButton className="btn-ghost p-0 min-h-0 hover:bg-transparent ml-auto max-xs:hidden" />
      </div>
      <ProfileStats className="mb-3" />
      <BlurCard className="p-6 mb-[22px]">
        <h5 className="text-base-525 text-start mb-4 truncate">
          Tokens bought <span className="text-base-525/40">(all time)</span>
        </h5>
        <AllTimeTokens />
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
      <LogoutButton className="mt-8 mx-auto" />
    </div>
  );
}
