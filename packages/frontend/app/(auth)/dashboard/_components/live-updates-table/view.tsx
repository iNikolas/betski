"use client";

import React from "react";

import { cn } from "@/utils/helpers";
import { Table } from "@/components/ui/table";
import { ContentCard } from "@/components/ui/content-card";
import { recentTransactionsAmount } from "@/config/constants";
import { useRecentTransactionsQueryData } from "@/utils/hooks/queries";

import { header } from "./config/constants";
import { createSkeletonData, mapTableData } from "./utils/helpers";

export function LiveUpdatesTable({
  className,
}: React.TableHTMLAttributes<HTMLTableElement>) {
  const { data } = useRecentTransactionsQueryData();

  return (
    <ContentCard
      className={cn("max-w-[580px] max-lg:mx-auto max-h-max", className)}
      contentTitle={
        <div className="w-full flex items-center justify-between">
          <h5>Live updates:</h5>
          <p className="text-primary/40 text-[14px] leading-[1.25]">
            Last {recentTransactionsAmount} activities
          </p>
        </div>
      }
    >
      <Table
        className="max-h-[500px] lg:max-h-[849px]"
        headers={header}
        rows={data ? mapTableData(data) : createSkeletonData()}
      />
    </ContentCard>
  );
}
