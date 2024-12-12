"use client";

import React from "react";
import Image from "next/image";

import { cn, formatNumber, shortenWalletAddress } from "@/utils/helpers";

import betskiCoinImg from "@/assets/images/betski-coin.png";

import { LeaderRecordProps } from "./types";

export function LeaderRecord({ className, data, ...props }: LeaderRecordProps) {
  return (
    <div
      className={cn(
        "relative bg-base-150 overflow-hidden rounded-t-lg flex justify-between w-full",
        className
      )}
      {...props}
    >
      <Image
        quality={100}
        className="absolute max-xs:min-w-[400px] max-w-[400px] xs:max-w-[330px] xs:min-w-300 top-1/2 xs:top-3/4 -translate-y-1/2 left-0 -translate-x-[44%] xs:-translate-x-[40%]"
        src={betskiCoinImg}
        alt="betski coin"
      />
      <div className="max-w-[94px] xs:min-w-[94px]" />
      <div className="relative z-10 text-[14px] leading-[1.25] px-[18px] py-3 xs:py-[26px] flex flex-col xs:flex-row xs:justify-between xs:w-full xs:items-center gap-[18px]">
        <div>
          <h2 className="text-start text-[18px] leading-[1.25] text-accent-gold font-semibold mb-1">
            TOP 1
          </h2>
          <p
            className={cn(
              "text-primary text-start",
              !data && "skeleton h-[14px] my-[1.75px]"
            )}
          >
            {data && shortenWalletAddress(data.walletAddress)}
          </p>
        </div>
        <div
          className={cn(
            "font-medium text-primary/80 [&>p]:flex [&>p]:gap-1.5 [&>p]:xs:justify-end [&_em]:text-success [&_em]:text-[14px] [&>p]:truncate",
            !data && "[&_em]:skeleton [&_em]:h-[14px]"
          )}
        >
          <p className="mb-[14px]">
            Total Transactions
            <em className={cn(!data && "w-[89px]")}>
              {data && `$${formatNumber(data.transactionValueUSD)}`}
            </em>
          </p>
          <p>
            Token Holdings
            <em className={cn(!data && "w-[99px]")}>
              {data &&
                !!data.tokenHoldingsUSD &&
                formatNumber(data.tokenHoldingsUSD)}
            </em>
          </p>
        </div>
      </div>
    </div>
  );
}
