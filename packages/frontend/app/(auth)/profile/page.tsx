import React from "react";

import { ProfileStats } from "@/components/containers/profile-stats";
import { LogoutButton } from "@/components/containers/logout-button";
import { WalletAddress } from "@/components/containers/wallet-address";

export default function Page() {
  return (
    <div className="pt-[49px] xs:pt-[42px] pb-[103px] xs:pb-[99px] lg:pb-[112px] max-w-content mx-auto">
      <div className="flex flex-col xs:flex-row xs:justify-between gap-3 items-center mb-[26px]">
        <WalletAddress />
        <h3 className="xs:order-1">Your profile</h3>
        <LogoutButton className="max-xs:hidden order-2" />
      </div>
      <ProfileStats />
      <LogoutButton className="mt-8 mx-auto" />
    </div>
  );
}
