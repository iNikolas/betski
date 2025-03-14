import React from "react";

import { ContentCard } from "@/components/ui/content-card";

import { editView } from "./_config/constants";
import { EditDataModal } from "./_components/edit-data-modal";
import { TotalSupplyValue } from "./_components/total-supply-value";
import { TotalSoldUsdValue } from "./_components/total-sold-usd-value";
import { AddTransactionForm } from "./_components/add-transaction-form";
import { EditableCardContent } from "./_components/editable-card-content";
import { AdminNavigation } from "@/components/containers/admin-navigaton";
import { TotalSoldTokenValue } from "./_components/total-sold-token-value";
import { TotalSupplyUsdValue } from "./_components/total-supply-usd-value";
import { PurchasedHistoryTable } from "./_components/purchased-history-table";
import { SearchTransactionsInput } from "./_components/search-transactions-input";
import { TotalAvailableTokensValue } from "./_components/total-available-tokens-value";
import { TotalAvailableTokensUsdValue } from "./_components/total-available-tokens-usd-value";
import { DeleteDataModal } from "./_components/delete-data-modal";

export default function Page() {
  return (
    <div className="max-w-[1168px] mx-auto py-11">
      <DeleteDataModal />
      <EditDataModal />
      <AdminNavigation />
      <section className="flex flex-wrap gap-[18px] sm:[&>*]:basis-[calc(50%_-_9px)] mb-8">
        <ContentCard contentTitle={<h5>Total Sold USD</h5>}>
          <EditableCardContent view={editView.totalSoldUsd}>
            <TotalSoldUsdValue />
          </EditableCardContent>
        </ContentCard>
        <ContentCard contentTitle={<h5>Total Sold token</h5>}>
          <EditableCardContent view={editView.totalSoldToken}>
            <TotalSoldTokenValue />
          </EditableCardContent>
        </ContentCard>
        <ContentCard contentTitle={<h5>Total Available Tokens</h5>}>
          <EditableCardContent view={editView.totalAvailableTokens}>
            <TotalAvailableTokensValue />
          </EditableCardContent>
        </ContentCard>
        <ContentCard contentTitle={<h5>Total Available Tokens in USD</h5>}>
          <EditableCardContent view={editView.totalAvailableTokensUsd}>
            <TotalAvailableTokensUsdValue />
          </EditableCardContent>
        </ContentCard>
        <ContentCard contentTitle={<h5>Total Supply</h5>}>
          <EditableCardContent view={editView.totalSupply}>
            <TotalSupplyValue />
          </EditableCardContent>
        </ContentCard>
        <ContentCard contentTitle={<h5>Total Supply in USD</h5>}>
          <EditableCardContent view={editView.totalSupplyUsd}>
            <TotalSupplyUsdValue />
          </EditableCardContent>
        </ContentCard>
      </section>
      <div className="flex flex-col gap-[18px] md:flex-row">
        <ContentCard
          className="md:max-w-[279px]"
          contentTitle={<h5>Add Transaction</h5>}
        >
          <AddTransactionForm className="px-[18px] pt-[28px] pb-6" />
        </ContentCard>
        <section className="border border-secondary-content/10 rounded-lg overflow-hidden max-h-max">
          <div className="bg-base-150 px-[18px] py-6">
            <SearchTransactionsInput />
          </div>
          <PurchasedHistoryTable />
        </section>
      </div>
    </div>
  );
}
