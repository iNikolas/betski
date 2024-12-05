import { Header } from "@/components/containers/header";
import React from "react";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="relative h-screen flex flex-col">
      <Header />
      <main className="h-full overflow-y-auto">{children}</main>
    </div>
  );
}
