import React from "react";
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
