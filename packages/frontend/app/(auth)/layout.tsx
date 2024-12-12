import React from "react";

import { Header } from "@/components/containers/header";
import { Footer } from "@/components/containers/footer";
import { IntroModal } from "@/components/containers/intro-modal";
import { OrderModal } from "@/components/containers/order-modal";
import { ProgressBar } from "@/components/containers/header/components/progress-bar";
import { MobileMenuOverlay } from "@/components/containers/mobile-menu/components/overlay";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="h-screen flex flex-col">
      <ProgressBar />
      <Header />
      <div className="relative flex flex-col justify-between h-full overflow-y-auto">
        <MobileMenuOverlay />
        <OrderModal />
        <IntroModal />
        <main className="px-3 xs:px-4">{children}</main>
        <Footer />
      </div>
    </div>
  );
}
