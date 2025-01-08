"use client";

import React from "react";

import { cn } from "@/utils/helpers";
import { Table } from "@/components/ui/table";
import { useReferralActivitiesInfiniteQueryData } from "@/utils/hooks/queries";

import { header } from "./config/constants";
import { createSkeletonData, mapTableData } from "./utils/helpers";
import { ReferralPaymentActivityRecord } from "@/entities/referral";

export function PurchasedHistoryTable({
  className,
  ...props
}: React.TableHTMLAttributes<HTMLTableElement>) {
  const { data, fetchNextPage, isFetchingNextPage, isLoading, hasNextPage } =
    useReferralActivitiesInfiniteQueryData();

  const purchaseHistoryData = React.useMemo(
    () =>
      mapTableData(
        data?.pages.reduce<ReferralPaymentActivityRecord[]>(
          (acc, val) => [...acc, ...val.data],
          []
        ) ?? []
      ),
    [data]
  );

  const rows = [
    ...purchaseHistoryData,
    ...(isFetchingNextPage || isLoading ? createSkeletonData() : []),
  ];

  return (
    <Table
      className={cn("[&_tbody_tr_td:nth-child(2)]:w-full h-[554px]", className)}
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
