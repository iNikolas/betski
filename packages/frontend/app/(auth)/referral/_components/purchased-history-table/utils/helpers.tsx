import {
  formatDateString,
  formatNumber,
  getRankColor,
  shortenWalletAddress,
} from "@/utils/helpers";
import { tablePageSize } from "@/config/constants";
import { TableProps } from "@/components/ui/table/types";
import { TableSkeleton } from "@/components/ui/table-skeleton";
import { ReferralPaymentActivityRecord } from "@/entities/referral";

import { headerKeysMap } from "../config/constants";

export function mapTableData(
  data: ReferralPaymentActivityRecord[]
): TableProps["rows"] {
  return data.map((item) => {
    return {
      key: item.id,
      [headerKeysMap.user]: (
        <div className="flex gap-1.5 items-center min-w-[185px]">
          <div
            className="w-1.5 h-1.5 rounded-full bg-base-250/20"
            style={{ backgroundColor: getRankColor(item.rank) }}
          />
          <span className="text-base-525/60 text-nowrap text-start">
            {shortenWalletAddress(item.address)}
          </span>
        </div>
      ),
      [headerKeysMap.date]: (
        <span className="text-base-525/60">
          {formatDateString(item.createdAt, "dd.MM.yyyy")}
        </span>
      ),
      [headerKeysMap.amount]: (
        <p className="text-base-525/60 text-end text-nowrap">
          {`${formatNumber(item.amount)} BETSKI`}
        </p>
      ),
    };
  });
}

export function createSkeletonData(): TableProps["rows"] {
  return Array.from({ length: tablePageSize }, (_, index) => {
    return {
      key: `skeleton-${index}`,
      [headerKeysMap.user]: (
        <div className="flex gap-1.5 items-center min-w-[185px]">
          <div className="skeleton w-1.5 h-1.5 rounded-full" />
          <TableSkeleton className="w-[72px]" />
        </div>
      ),
      [headerKeysMap.date]: <TableSkeleton className="w-[78px]" />,
      [headerKeysMap.amount]: (
        <div className="flex items-center gap-2 justify-end text-base-525/60">
          <TableSkeleton className="w-6" /> BETSKI
        </div>
      ),
    };
  });
}
