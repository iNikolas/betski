import React from "react";
import { usePathname, useRouter } from "next/navigation";
import { usePrivy } from "@privy-io/react-auth";

import { guestRoutesList, routes } from "@/config/navigation";

export function useAuthRedirect() {
  const router = useRouter();
  const pathname = usePathname();

  const { ready, authenticated } = usePrivy();

  React.useLayoutEffect(() => {
    if (!ready) {
      return;
    }

    if (!authenticated) {
      router.push(routes.login);
    }

    if (
      authenticated &&
      guestRoutesList.some((route) => pathname.includes(route))
    ) {
      router.push(routes.dashboard);
    }
  }, [authenticated, pathname, ready, router]);
}
