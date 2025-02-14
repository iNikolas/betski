"use client";

import React from "react";

import { cn } from "@/utils/helpers";
import { Table } from "@/components/ui/table";
import { useActivePromosQueryData } from "@/utils/hooks/queries/promo";

import { header } from "./config/constants";
import { createSkeletonData, mapTableData } from "./utils/helpers";

export function ActivePromosTable({
  className,
  ...props
}: React.TableHTMLAttributes<HTMLTableElement>) {
  const { data } = useActivePromosQueryData();

  const rows = data ? mapTableData(data) : createSkeletonData();

  return (
    <Table
      className={cn(
        "[&_td]:px-[15px] [&_th]:px-[15px] max-h-[396px]",
        className
      )}
      headers={header}
      rows={rows}
      {...props}
    />
  );
}
