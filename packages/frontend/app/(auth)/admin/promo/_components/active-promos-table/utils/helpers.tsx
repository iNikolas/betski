import {
  cn,
  formatDateString,
  formatNumber,
  shortenWalletAddress,
  showSuccessMessage,
} from "@/utils/helpers";
import { ReferralPromo } from "@/entities/promo";
import { tablePageSize } from "@/config/constants";
import { TableProps } from "@/components/ui/table/types";
import { TableSkeleton } from "@/components/ui/table-skeleton";

import { DeleteButton } from "../../delete-button";
import { headerKeysMap } from "../config/constants";

export function mapTableData(data: ReferralPromo[]): TableProps["rows"] {
  return data.map((item) => {
    return {
      key: item.id,
      [headerKeysMap.title]: (
        <p className="text-start text-base-525 text-nowrap min-w-[110px]">
          {item.name}
        </p>
      ),
      [headerKeysMap.description]: (
        <div className="tooltip" data-tip={item.description}>
          <div className="text-base-525 text-nowrap text-start min-w-[74px]">
            {shortenWalletAddress(item.description)}
          </div>
        </div>
      ),
      [headerKeysMap.validUntil]: (
        <div className="text-base-525 text-nowrap text-start min-w-[74px]">
          <p className="text-start">
            {formatDateString(item.validUntill, "yyyy/MM/dd")}
          </p>
          <p className="text-start text-[12px] text-base-525/60">
            {formatDateString(item.validUntill, "HH:mm:ss")}
          </p>
        </div>
      ),
      [headerKeysMap.code]: (
        <p className={cn("text-base-525/60 min-w-[110px] text-center")}>
          {item.code}
        </p>
      ),
      [headerKeysMap.bonus]: (
        <p className="text-center text-success min-w-[60px]">{`${formatNumber(
          item.bonusPercentage
        )} %`}</p>
      ),
      [headerKeysMap.address]: (
        <p
          onClick={() => {
            navigator.clipboard.writeText(item.userAddress);
            showSuccessMessage("Wallet address copied");
          }}
          className="text-base-525/60 text-end text-nowrap min-w-[90px] cursor-pointer"
        >
          {shortenWalletAddress(item.userAddress)}
        </p>
      ),
      [headerKeysMap.delete]: (
        <div className="flex justify-end min-w-[110px]">
          <DeleteButton selectedId={item.id} />
        </div>
      ),
    };
  });
}

export function createSkeletonData(): TableProps["rows"] {
  return Array.from({ length: tablePageSize }, (_, index) => {
    return {
      key: `skeleton-${index}`,
      [headerKeysMap.title]: (
        <div className="min-w-[110px]">
          <TableSkeleton className="w-[106px]" />
        </div>
      ),
      [headerKeysMap.description]: (
        <div className="min-w-[74px]">
          <TableSkeleton className="w-[60px]" />
        </div>
      ),
      [headerKeysMap.validUntil]: (
        <div className="min-w-[74px]">
          <TableSkeleton className="w-[80px]" />
          <TableSkeleton className="w-[47px] h-3" />
        </div>
      ),
      [headerKeysMap.code]: (
        <div className={cn("flex justify-center min-w-[110px]")}>
          <TableSkeleton className="w-[74px]" />
        </div>
      ),
      [headerKeysMap.bonus]: (
        <div className="flex justify-center items-center gap-2 text-success min-w-[60px]">
          <TableSkeleton className="w-6" />%
        </div>
      ),
      [headerKeysMap.address]: (
        <div className="min-w-[90px] flex justify-end items-center">
          <TableSkeleton className="w-[74px]" />
        </div>
      ),
      [headerKeysMap.delete]: (
        <div className="flex justify-end min-w-[110px]">
          <DeleteButton />
        </div>
      ),
    };
  });
}
