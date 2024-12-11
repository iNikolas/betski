import React from "react";

import { BlurCard } from "@/components/ui/blur-card";

import { UserRank } from "./_components/user-rank";
import { LeaderboardTable } from "./_components/leaderboard-table";

export default function Page() {
  return (
    <div className="pt-12 xs:pt-[42px] pb-[84px] xs:pb-[117px] lg:pb-[130px] mx-auto max-w-content">
      <h3 className="mb-[18px]">Leaderboard</h3>
      <div className="rounded-lg border border-secondary-content/10 overflow-hidden mb-[22px]">
        <LeaderboardTable />
      </div>
      <BlurCard className="px-6 py-7 flex flex-col xs:flex-row xs:items-end gap-3 justify-between">
        <UserRank />
      </BlurCard>
    </div>
  );
}
