import React from "react";
import { usePrivy } from "@privy-io/react-auth";
import useResizeObserver from "@react-hook/resize-observer";

export function useSize<T extends HTMLElement>(
  target: React.MutableRefObject<T | null>
) {
  const [size, setSize] = React.useState<DOMRect>();

  React.useLayoutEffect(() => {
    setSize(target.current?.getBoundingClientRect());
  }, [target]);

  useResizeObserver(target, (entry) => setSize(entry.contentRect));

  return size;
}

export function useWidth(
  target: React.MutableRefObject<HTMLDivElement | null>
) {
  const size = useSize(target);

  return size?.width ?? 0;
}

export function useUserWallertAddress() {
  const { user, ready } = usePrivy();

  if (!ready || !user) {
    return null;
  }

  return user.wallet?.address ?? null;
}
