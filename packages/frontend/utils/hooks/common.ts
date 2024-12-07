import useResizeObserver from "@react-hook/resize-observer";
import React from "react";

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
