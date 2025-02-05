import React from "react";

import { ContentCard } from "@/components/ui/content-card";

import { TotalSoldUsdValue } from "./_components/total-sold-usd-value";
import { EditableCardContent } from "./_components/editable-card-content";
import { TotalSoldTokenValue } from "./_components/total-sold-token-value";
import { TotalAvailableTokensValue } from "./_components/total-available-tokens-value";
import { TotalAvailableTokensUsdValue } from "./_components/total-available-tokens-usd-value";

export default function Page() {
  return (
    <div className="max-w-[1168px] mx-auto py-11">
      <section className="flex flex-wrap gap-[18px] sm:[&>*]:basis-[calc(50%_-_9px)]">
        <ContentCard contentTitle={<h5>Total Sold USD</h5>}>
          <EditableCardContent>
            <TotalSoldUsdValue />
          </EditableCardContent>
        </ContentCard>
        <ContentCard contentTitle={<h5>Total Sold token</h5>}>
          <EditableCardContent>
            <TotalSoldTokenValue />
          </EditableCardContent>
        </ContentCard>
        <ContentCard contentTitle={<h5>Total Available Tokens</h5>}>
          <EditableCardContent>
            <TotalAvailableTokensValue />
          </EditableCardContent>
        </ContentCard>
        <ContentCard contentTitle={<h5>Total Available Tokens in USD</h5>}>
          <EditableCardContent>
            <TotalAvailableTokensUsdValue />
          </EditableCardContent>
        </ContentCard>
      </section>
    </div>
  );
}
