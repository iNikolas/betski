import { Transaction } from "@/entities/trading";
import { TableProps } from "@/components/ui/table/types";
import { recentTransactionsAmount } from "@/config/constants";
import { TableSkeleton } from "@/components/ui/table-skeleton";
import {
  formatNumber,
  getRankColor,
  shortenWalletAddress,
  showSuccessMessage,
} from "@/utils/helpers";

import { headerKeysMap } from "../config/constants";

import CopyFillIcon from "@/assets/icons/copy-fill.svg";

export function mapTableData(data: Transaction[]): TableProps["rows"] {
  return data.map((item) => {
    return {
      key: item.id,
      [headerKeysMap.account]: (
        <div className="flex gap-1.5 items-center">
          <div
            className="w-1.5 h-1.5 rounded-full bg-base-250/20"
            style={{ backgroundColor: getRankColor(item.leaderboardPos) }}
          />
          {shortenWalletAddress(item.wallet)}
          <button
            className="btn btn-ghost p-0 min-h-0"
            type="button"
            onClick={() => {
              navigator.clipboard.writeText(item.wallet ?? "");
              showSuccessMessage("Wallet address copied");
            }}
          >
            <CopyFillIcon />
          </button>
        </div>
      ),
      [headerKeysMap.amount]: (
        <span className="text-success">{`$${formatNumber(item.amount)}`}</span>
      ),
      [headerKeysMap.bonus]: (
        <span className="text-success">{`$${formatNumber(item.betskiBonus || 0)}`}</span>
      ),
      [headerKeysMap.leaderboard]: (
        <span className="text-base-475">{item.leaderboardPos}</span>
      ),
      [headerKeysMap.recent]: `${formatNumber(
        item.recentTokenPurchasesAmount
      )} BETSKI`,
    };
  });
}

export function createSkeletonData(): TableProps["rows"] {
  return Array.from({ length: recentTransactionsAmount }, (_, index) => {
    return {
      key: `skeleton-${index}`,
      [headerKeysMap.account]: (
        <div className="flex gap-1.5 items-center">
          <div className="skeleton w-1.5 h-1.5 rounded-full" />
          <TableSkeleton className="w-[74px]" />
        </div>
      ),
      [headerKeysMap.amount]: <TableSkeleton className="w-[78px]" />,
      [headerKeysMap.leaderboard]: <TableSkeleton className="w-[55px]" />,
      [headerKeysMap.recent]: <TableSkeleton className="w-[73px]" />,
    };
  });
}
