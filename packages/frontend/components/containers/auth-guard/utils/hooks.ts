import React from "react";
import { usePrivy } from "@privy-io/react-auth";
import { usePathname, useRouter } from "next/navigation";

import {
  guestRoutesList,
  protectedRoutesList,
  routes,
} from "@/config/navigation";
import { userRoles } from "@/config/constants";

export function useAuthRedirect() {
  const router = useRouter();
  const pathname = usePathname();

  const { ready, authenticated, user } = usePrivy();

  React.useLayoutEffect(() => {
    if (!ready) {
      return;
    }

    if (
      !authenticated &&
      protectedRoutesList.some((route) => pathname.includes(route))
    ) {
      router.push(routes.login);
    }

    if (
      (authenticated &&
        guestRoutesList.some((route) => pathname.includes(route))) ||
      (pathname.startsWith(routes.admin) &&
        user?.customMetadata?.role !== userRoles.admin)
    ) {
      router.push(routes.dashboard);
    }
  }, [authenticated, pathname, ready, router, user]);
}
