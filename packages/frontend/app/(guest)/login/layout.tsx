import React from "react";

import BottomLeftSvg from "@/assets/backgrounds/bottom-left.svg";
import TopRightSvg from "@/assets/backgrounds/top-right.svg";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="relative h-screen flex flex-col items-center justify-center px-3">
      <BottomLeftSvg className="absolute bottom-0 left-0 max-w-[100vw] -z-10" />
      <TopRightSvg className="absolute top-0 right-0 max-w-[100vw] -z-10" />
      {children}
    </main>
  );
}
