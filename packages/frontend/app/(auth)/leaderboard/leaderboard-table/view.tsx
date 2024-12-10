"use client";

import React from "react";

import { cn } from "@/utils/helpers";
import { Table } from "@/components/ui/table";
import { LeaderboardPosition } from "@/entities/leaderboard";
import { useLeaderboardInfiniteQueryData } from "@/utils/hooks/queries";

import { header } from "./config/constants";
import { createSkeletonData, mapTableData } from "./utils/helpers";

export function LeaderboardTable({
  className,
  ...props
}: React.TableHTMLAttributes<HTMLTableElement>) {
  const { data, fetchNextPage, isFetchingNextPage, isLoading, hasNextPage } =
    useLeaderboardInfiniteQueryData();

  const leaderboardData = React.useMemo(
    () =>
      mapTableData(
        data?.pages.reduce<LeaderboardPosition[]>(
          (acc, val) => [...acc, ...val.data],
          []
        ) ?? []
      ),
    [data]
  );

  const rows = [
    ...leaderboardData,
    ...(isFetchingNextPage || isLoading ? createSkeletonData() : []),
  ];

  return (
    <Table
      showHeader={false}
      onScrollEnd={() => {
        if (hasNextPage) {
          fetchNextPage();
        }
      }}
      className={cn(
        "max-h-[560px] [&_tbody_td]:py-[18px] [&_tbody_tr_td:nth-child(2)]:px-0 [&_tbody_tr_td:nth-child(2)]:w-full [&_tbody_tr:first-child]:hidden [&_tbody_td]:min-w-0",
        className
      )}
      headers={header}
      rows={rows}
      {...props}
    >
      <div>
        <div className="px-[18px] py-3">
          <h2 className="text-start text-[18px] leading-[1.25] text-accent-gold font-semibold">
            TOP 1
          </h2>
        </div>
      </div>
    </Table>
  );
}
