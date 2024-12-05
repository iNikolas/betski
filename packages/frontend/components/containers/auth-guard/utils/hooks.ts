import React from "react";
import { useRouter } from "next/navigation";
import { usePrivy } from "@privy-io/react-auth";
import { routes } from "@/config/navigation";

export function useAuthRedirect() {
  const router = useRouter();

  const { ready, authenticated } = usePrivy();

  React.useLayoutEffect(() => {
    if (!ready) {
      return;
    }

    if (!authenticated) {
      router.push(routes.login);
    } else {
      router.push(routes.dashboard);
    }
  }, [authenticated, ready, router]);
}
