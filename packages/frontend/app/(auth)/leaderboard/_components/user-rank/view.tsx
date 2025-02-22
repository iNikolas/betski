"use client";

import React from "react";

import {
  cn,
  formatNumber,
  getRankColor,
  shortenWalletAddress,
} from "@/utils/helpers";
import { useUserLeaderboardPositionQueryData } from "@/utils/hooks/queries";
import { usePrivy } from "@privy-io/react-auth";

export function UserRank() {
  const { ready, authenticated } = usePrivy();
  const { data: user } = useUserLeaderboardPositionQueryData();

  const isDummyData = ready && !authenticated;

  return (
    <>
      <div>
        <h5 className="text-base-525 mb-3 text-start">Your place</h5>
        <div className="flex gap-[18px] items-center">
          <p
            className={cn(
              "min-w-[35px] px-1.5 h-6 font-medium text-14px flex items-center justify-center bg-base-350 text-base-525 rounded-sm",
              !user && !isDummyData && "skeleton"
            )}
          >
            {user?.rank || "N/A"}
          </p>
          <p className="flex gap-1.5 items-center text-start text-[14px] text-base-525">
            <span
              className={cn(
                "bg-base-250 size-1.5 rounded-full",
                !user && !isDummyData && "skeleton"
              )}
              {...(user && {
                style: { backgroundColor: getRankColor(user.rank) },
              })}
            />
            <span
              className={cn(
                !user && !isDummyData && "skeleton w-[74px] h-[14px]"
              )}
            >
              {user && shortenWalletAddress(user.walletAddress)}
            </span>
          </p>
        </div>
      </div>
      <p className="text-start text-base-525/80 text-[14px] leading-[1.25] flex gap-1.5">
        Total Transactions
        <span
          className={cn(
            "text-base-525/40",
            !user && !isDummyData && "h-[14px] skeleton w-[87px]"
          )}
        >
          {(user || isDummyData) &&
            `$${formatNumber(user?.transactionValueUSD ?? 0)}`}
        </span>
      </p>
    </>
  );
}
