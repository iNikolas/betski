import React from "react";

import { LeaderboardTable } from "./leaderboard-table";

export default function Page() {
  return (
    <div className="pt-12 xs:pt-[42px] pb-[84px] xs:pb-[117px] lg:pb-[130px]">
      <h3 className="mb-[18px]">Leaderboard</h3>
      <div className="rounded-lg border border-secondary-content/10 overflow-hidden">
        <LeaderboardTable />
      </div>
    </div>
  );
}
