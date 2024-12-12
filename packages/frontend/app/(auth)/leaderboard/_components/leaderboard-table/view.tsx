"use client";

import React from "react";

import { cn } from "@/utils/helpers";
import { Table } from "@/components/ui/table";
import { LeaderboardPosition } from "@/entities/leaderboard";
import { useLeaderboardInfiniteQueryData } from "@/utils/hooks/queries";

import { header } from "./config/constants";
import { LeaderRecord } from "./conponents/leader-record";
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
          (acc, val) => [...acc, ...val.top.data],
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
        if (hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      }}
      className={cn(
        "max-h-[560px] [&_tbody_tr]:max-xs:relative [&_tbody_tr_td:last-child]:max-xs:absolute [&_tbody_tr_td:last-child]:max-xs:top-[36px] [&_tbody_tr_td:last-child]:max-xs:left-0 [&_tbody_tr]:max-xs:h-[90px] [&_tbody_tr_td]:max-xs:align-top [&_tbody_td]:py-[18px] [&_tbody_tr_td:nth-child(2)]:px-0 [&_tbody_tr_td:nth-child(2)]:w-full [&_tbody_tr:first-child]:hidden [&_tbody_td]:min-w-0",
        className
      )}
      headers={header}
      rows={rows}
      {...props}
    >
      <LeaderRecord data={data?.pages[0].top.data[0]} />
    </Table>
  );
}
