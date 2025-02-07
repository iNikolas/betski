"use client";

import React from "react";

import { cn } from "@/utils/helpers";
import { Table } from "@/components/ui/table";
import { PurchaseRecord } from "@/entities/trading";
import {
  useLeaderboardPositionByWalletAddressQueryData,
  useReferralStatsByWalletAddressQueryData,
  useUserOrdersByWalletAddressInfiniteQueryData,
} from "@/utils/hooks/queries";

import { header } from "./config/constants";
import { createSkeletonData, mapTableData } from "./utils/helpers";
import { useSearchStore } from "../../store";

export function PurchasedHistoryTable({
  className,
  ...props
}: React.TableHTMLAttributes<HTMLTableElement>) {
  const { data, fetchNextPage, isFetchingNextPage, isLoading, hasNextPage } =
    useUserOrdersByWalletAddressInfiniteQueryData();

  const { data: referrals } = useReferralStatsByWalletAddressQueryData();

  const { data: leaderboard } =
    useLeaderboardPositionByWalletAddressQueryData();

  const address = useSearchStore((store) => store.value);

  const purchaseHistoryData = React.useMemo(
    () =>
      mapTableData(
        data?.pages.reduce<PurchaseRecord[]>(
          (acc, val) => [...acc, ...val.data],
          []
        ) ?? [],
        {
          address,
          referrals: referrals ?? null,
          leaderboard: leaderboard ?? null,
        }
      ),
    [data, address, referrals, leaderboard]
  );

  const rows = [
    ...purchaseHistoryData,
    ...(isFetchingNextPage || isLoading ? createSkeletonData() : []),
  ];

  return (
    <Table
      className={cn(
        "[&_tbody_tr_td:nth-child(2)]:w-full max-h-[396px]",
        className
      )}
      onScrollEnd={() => {
        if (hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      }}
      headers={header}
      rows={rows}
      {...props}
    />
  );
}
