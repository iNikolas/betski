import { tablePageSize } from "@/config/constants";
import { PurchaseRecord } from "@/entities/trading";
import { TableProps } from "@/components/ui/table/types";
import { TableSkeleton } from "@/components/ui/table-skeleton";
import { formatDateString, formatNumber } from "@/utils/helpers";

import { headerKeysMap } from "../config/constants";

export function mapTableData(data: PurchaseRecord[]): TableProps["rows"] {
  return data.map((item) => {
    return {
      key: item.id,
      [headerKeysMap.date]: (
        <p className="text-base-525/60 text-nowrap text-start min-w-[185px]">
          {formatDateString(item.createdAt)}
        </p>
      ),
      [headerKeysMap.amount]: (
        <span className="text-success">{`$${formatNumber(item.amountUSD)}`}</span>
      ),
      [headerKeysMap.tokens]: (
        <p className="text-base-525/60 text-end text-nowrap">
          {`${formatNumber(item.amountTokens)} BETSKI`}
        </p>
      ),
    };
  });
}

export function createSkeletonData(): TableProps["rows"] {
  return Array.from({ length: tablePageSize }, (_, index) => {
    return {
      key: `skeleton-${index}`,
      [headerKeysMap.date]: <TableSkeleton className="w-[97px]" />,
      [headerKeysMap.amount]: <TableSkeleton className="w-[78px]" />,
      [headerKeysMap.tokens]: (
        <div className="flex justify-end">
          <TableSkeleton className="w-[73px]" />
        </div>
      ),
    };
  });
}
