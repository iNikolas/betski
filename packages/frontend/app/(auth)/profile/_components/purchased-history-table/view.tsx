"use client";

import React from "react";

import { cn } from "@/utils/helpers";
import { Table } from "@/components/ui/table";
import { PurchaseRecord } from "@/entities/trading";
import { usePurchaseHistoryInfiniteQueryData } from "@/utils/hooks/queries";

import { header } from "./config/constants";
import { createSkeletonData, mapTableData } from "./utils/helpers";

export function PurchasedHistoryTable({
  className,
  ...props
}: React.TableHTMLAttributes<HTMLTableElement>) {
  const { data, fetchNextPage, isFetchingNextPage, isLoading, hasNextPage } =
    usePurchaseHistoryInfiniteQueryData();

  const purchaseHistoryData = React.useMemo(
    () =>
      mapTableData(
        data?.pages.reduce<PurchaseRecord[]>(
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
