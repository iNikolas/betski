"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { usePrivy } from "@privy-io/react-auth";

import { routes } from "@/config/navigation";

import { useAuthRedirect } from "./utils/hooks";
import { userRoles } from "@/config/constants";

export function AuthGuard({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const { ready, authenticated, user } = usePrivy();

  useAuthRedirect();

  if (
    !ready ||
    (ready && authenticated && !user) ||
    (pathname.startsWith(routes.login) && authenticated) ||
    (pathname.startsWith(routes.admin) && !authenticated) ||
    (pathname.startsWith(routes.admin) &&
      user?.customMetadata?.role !== userRoles.admin)
  ) {
    return (
      <span className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 loading loading-bars loading-lg" />
    );
  }

  return children;
}
