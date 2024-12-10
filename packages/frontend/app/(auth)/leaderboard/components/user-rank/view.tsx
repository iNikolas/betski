"use client";

import React from "react";

import { useUserLeaderboardRankQueryData } from "@/utils/hooks/queries";
import {
  cn,
  formatNumber,
  getRankColor,
  shortenWalletAddress,
} from "@/utils/helpers";

export function UserRank() {
  const { data } = useUserLeaderboardRankQueryData();
  return (
    <>
      <div>
        <h5 className="text-base-525 mb-3 text-start">Your place</h5>
        <div className="flex gap-[18px] items-center">
          <p
            className={cn(
              "min-w-[35px] px-1.5 h-6 font-medium text-14px flex items-center justify-center bg-base-350 text-base-525 rounded-sm",
              !data && "skeleton"
            )}
          >
            {data?.rank}
          </p>
          <p className="flex gap-1.5 items-center text-start text-[14px] text-base-525">
            <span
              className={cn(
                "bg-base-250 size-1.5 rounded-full",
                !data && "skeleton"
              )}
              {...(data && {
                style: { backgroundColor: getRankColor(data.rank) },
              })}
            />
            <span className={cn(!data && "skeleton w-[74px] h-[14px]")}>
              {data && shortenWalletAddress(data?.walletAddress)}
            </span>
          </p>
        </div>
      </div>
      <p className="text-start text-base-525/80 text-[14px] leading-[1.25] flex gap-1.5">
        Total Transactions
        <span
          className={cn(
            "text-base-525/40",
            !data && "h-[14px] skeleton w-[87px]"
          )}
        >
          {data && `$${formatNumber(data.transactionValueUSD)}`}
        </span>
      </p>
    </>
  );
}
