"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { usePrivy } from "@privy-io/react-auth";

import { routes } from "@/config/navigation";
import { useBearerTokenQueryData } from "@/utils/hooks/queries";

import { useAuthRedirect } from "./utils/hooks";

export function AuthGuard({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { data } = useBearerTokenQueryData();
  const pathname = usePathname();
  const { ready, authenticated } = usePrivy();

  useAuthRedirect();

  if (
    !ready ||
    (pathname.startsWith(routes.login) && authenticated) ||
    (ready && authenticated && !data)
  ) {
    return (
      <span className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 loading loading-bars loading-lg" />
    );
  }

  return children;
}
