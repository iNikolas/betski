import React from "react";

import { ContentCard } from "@/components/ui/content-card";
import { AdminNavigation } from "@/components/containers/admin-navigaton";

import { AddPromoForm } from "./_components/add-promo-form";
import { DeleteDataModal } from "./_components/delete-data-modal";
import { ActivePromosTable } from "./_components/active-promos-table";

export default function Page() {
  return (
    <div className="max-w-[1168px] mx-auto py-11">
      <DeleteDataModal />
      <AdminNavigation />
      <div className="flex flex-col gap-[18px] md:flex-row">
        <ContentCard
          className="md:max-w-[279px]"
          contentTitle={<h5>Add Promo</h5>}
        >
          <AddPromoForm className="px-[18px] pt-[28px] pb-6" />
        </ContentCard>
        <section className="border border-secondary-content/10 rounded-lg overflow-hidden max-h-max w-full">
          <ActivePromosTable />
        </section>
      </div>
    </div>
  );
}
