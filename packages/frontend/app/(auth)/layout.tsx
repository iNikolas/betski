import React from "react";

import { Header } from "@/components/containers/header";
import { Footer } from "@/components/containers/footer";
import { IntroModal } from "@/components/containers/intro-modal";
import { OrderModal } from "@/components/containers/order-modal";
import { DiscordModal } from "@/components/containers/discord-modal";
import { ProgressBar } from "@/components/containers/header/components/progress-bar";
import { MobileMenuOverlay } from "@/components/containers/mobile-menu/components/overlay";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <MobileMenuOverlay />
      <div className="h-screen flex flex-col">
        <ProgressBar className="relative z-50" />
        <Header className="relative z-50" />
        <div className="relative flex flex-col justify-between h-full overflow-y-auto">
          <OrderModal />
          <IntroModal />
          <DiscordModal />
          <main className="px-3 xs:px-4">{children}</main>
          <Footer />
        </div>
      </div>
    </>
  );
}
