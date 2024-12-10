import { Transaction } from "@/entities/trading";
import { shortenWalletAddress } from "@/utils/helpers";
import { TableProps } from "@/components/ui/table/types";
import { recentTransactionsAmount } from "@/config/constants";
import { TableSkeleton } from "@/components/ui/table-skeleton";

import { headerKeysMap } from "../config/constants";

function generateColorFromWallet(wallet: string): string {
  let hash = 0;
  for (let i = 0; i < wallet.length; i++) {
    hash = wallet.charCodeAt(i) + ((hash << 5) - hash);
  }
  const hue = Math.abs(hash) % 360;
  return `hsl(${hue}, 70%, 60%)`;
}

export function mapTableData(data: Transaction[]): TableProps["rows"] {
  return data.map((item) => {
    return {
      key: item.id,
      [headerKeysMap.account]: (
        <div className="flex gap-1.5 items-center">
          <div
            className="w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: generateColorFromWallet(item.wallet) }}
          />
          {shortenWalletAddress(item.wallet)}
        </div>
      ),
      [headerKeysMap.amount]: (
        <span className="text-success">{`$${Number.parseFloat(item.amount.toFixed(2)).toLocaleString()}`}</span>
      ),
      [headerKeysMap.leaderboard]: (
        <span className="text-base-475">{item.leaderboardPos}</span>
      ),
      [headerKeysMap.recent]: `${item.recentTokenPurchasesAmount} BETSKI`,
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
