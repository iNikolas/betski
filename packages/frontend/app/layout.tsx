import type { Metadata } from "next";
import { Lexend } from "next/font/google";
import { ToastContainer } from "react-toastify";

import { cn } from "@/utils/helpers";
import { AuthGuard } from "@/components/containers/auth-guard";
import { ReactQueryProvider } from "@/utils/providers/react-query-provider";
import { AuthWalletProvider } from "@/utils/providers/auth-wallet-provider";
import { GoogleAnalytics } from '@next/third-parties/google';

import "./globals.css";
import "react-toastify/dist/ReactToastify.css";

const lexend = Lexend({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Betski",
  description: "Betski token sale",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" style={{ scrollBehavior: "smooth" }}>
      <body className={cn(lexend.className, "antialiased overflow-hidden")}>
        <ToastContainer draggable theme="dark" />
        <ReactQueryProvider>
          <AuthWalletProvider>
            <AuthGuard>{children}</AuthGuard>
          </AuthWalletProvider>
        </ReactQueryProvider>
      </body>
      <GoogleAnalytics gaId={'G-M3HRW79HT2'}/>
    </html>
  );
}
