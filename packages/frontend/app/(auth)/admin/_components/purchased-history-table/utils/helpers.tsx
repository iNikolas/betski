import {
  cn,
  formatDateString,
  formatNumber,
  shortenWalletAddress,
  showSuccessMessage,
} from "@/utils/helpers";
import { Referrals } from "@/entities/referral";
import { tablePageSize } from "@/config/constants";
import { PurchaseRecord } from "@/entities/trading";
import { TableProps } from "@/components/ui/table/types";
import { TableSkeleton } from "@/components/ui/table-skeleton";

import { headerKeysMap } from "../config/constants";

export function mapTableData(
  data: PurchaseRecord[],
  { address, referrals }: { address: string; referrals: Referrals | null }
): TableProps["rows"] {
  return data.map((item) => {
    return {
      key: item.id,
      [headerKeysMap.address]: (
        <p className="text-base-525 text-start min-w-[112px]">
          {shortenWalletAddress(address)}
        </p>
      ),
      [headerKeysMap.date]: (
        <div className="text-base-525 text-nowrap text-start min-w-[102px]">
          <p className="text-start">
            {formatDateString(item.createdAt, "yyyy/MM/dd")}
          </p>
          <p className="text-start text-[12px] text-base-525/60">
            {formatDateString(item.createdAt, "HH:mm:ss")}
          </p>
        </div>
      ),
      [headerKeysMap.transactionHash]: (
        <span
          onClick={() => {
            navigator.clipboard.writeText(item.transactionHash);
            showSuccessMessage("Transaction hash copied");
          }}
          className="text-base-525/60 min-w-[132px] cursor-pointer"
        >
          {shortenWalletAddress(item.transactionHash)}
        </span>
      ),
      [headerKeysMap.referrals]: (
        <p
          className={cn(
            "text-base-525/60 min-w-[70px] text-center",
            !referrals && "skeleton h-[14px] w-[35px]"
          )}
        >
          {referrals?.amount}
        </p>
      ),
      [headerKeysMap.amount]: (
        <p className="text-end text-success min-w-[132px]">{`${formatNumber(
          item.amountTokens
        )} BETSKI`}</p>
      ),
      [headerKeysMap.destinationAddress]: (
        <p
          onClick={() => {
            navigator.clipboard.writeText(item.destinationWalletAddress);
            showSuccessMessage("Destination wallet address copied");
          }}
          className="text-base-525/60 text-end text-nowrap min-w-[198px] cursor-pointer"
        >
          {shortenWalletAddress(item.destinationWalletAddress)}
        </p>
      ),
    };
  });
}

export function createSkeletonData(): TableProps["rows"] {
  return Array.from({ length: tablePageSize }, (_, index) => {
    return {
      key: `skeleton-${index}`,
      [headerKeysMap.address]: (
        <div className="min-w-[112px]">
          <TableSkeleton className="w-[74px]" />
        </div>
      ),
      [headerKeysMap.date]: (
        <div className="min-w-[102px]">
          <TableSkeleton className="w-[80px]" />
          <TableSkeleton className="w-[47px] h-3" />
        </div>
      ),
      [headerKeysMap.transactionHash]: (
        <div className="min-w-[132px]">
          <TableSkeleton className="w-[74px]" />
        </div>
      ),
      [headerKeysMap.referrals]: (
        <div className="flex justify-center min-w-[35px]">
          <TableSkeleton className="w-6" />
        </div>
      ),
      [headerKeysMap.amount]: (
        <div className="flex justify-end items-center gap-2 text-success min-w-[132px]">
          <TableSkeleton className="w-6" />
          BETSKI
        </div>
      ),
      [headerKeysMap.destinationAddress]: (
        <div className="flex justify-end min-w-[198px]">
          <TableSkeleton className="w-[74px]" />
        </div>
      ),
    };
  });
}
