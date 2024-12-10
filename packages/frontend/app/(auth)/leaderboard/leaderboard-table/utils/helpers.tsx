import { colors, palette } from "@/theme";
import { shortenWalletAddress } from "@/utils/helpers";
import { TableProps } from "@/components/ui/table/types";
import { leaderboardPageSize } from "@/config/constants";
import { LeaderboardPosition } from "@/entities/leaderboard";
import { TableSkeleton } from "@/components/ui/table-skeleton";

import { headerKeysMap } from "../config/constants";

function getRankColor(rank: number) {
  switch (rank) {
    case 2:
      return colors["base-450"];
    case 3:
      return palette.warning;
    default:
      return "";
  }
}

export function mapTableData(data: LeaderboardPosition[]): TableProps["rows"] {
  return data.map((item) => {
    return {
      key: item.rank.toString(),
      [headerKeysMap.position]: (
        <p className="flex items-center justify-center text-primary size-6 rounded-[4px] bg-base-350">
          {item.rank}
        </p>
      ),
      [headerKeysMap.account]: (
        <div className="flex gap-1.5 items-center">
          <div
            className="w-1.5 h-1.5 rounded-full bg-base-250"
            style={{ backgroundColor: getRankColor(item.rank) }}
          />
          {shortenWalletAddress(item.walletAddress)}
        </div>
      ),
      [headerKeysMap.stats]: (
        <p className="text-primary/80 text-end text-nowrap">
          Total Transactions{" "}
          <span className="text-primary/40 font-normal">
            {`$${Number.parseFloat(
              item.transactionValueUSD.toFixed(2)
            ).toLocaleString()}`}
          </span>
        </p>
      ),
    };
  });
}

export function createSkeletonData(): TableProps["rows"] {
  return Array.from({ length: leaderboardPageSize }, (_, index) => {
    return {
      key: `skeleton-${index}`,
      [headerKeysMap.position]: <p className="skeleton size-6" />,
      [headerKeysMap.account]: (
        <div className="flex gap-1.5 items-center">
          <div className="skeleton w-1.5 h-1.5 rounded-full" />
          <TableSkeleton className="w-[74px]" />
        </div>
      ),
      [headerKeysMap.stats]: (
        <div className="text-primary/80 text-end flex gap-1 text-nowrap">
          Total Transactions
          <TableSkeleton className="w-[87px]" />
        </div>
      ),
    };
  });
}
