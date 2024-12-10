import React from "react";
import { useInView } from "react-intersection-observer";

import { TableProps } from "../types";

export function useScrollEnd({
  rows,
  onScrollEnd,
}: Pick<TableProps, "rows" | "onScrollEnd">) {
  const { ref, inView } = useInView();

  const onScrollEndRef = React.useRef(onScrollEnd);

  React.useEffect(() => {
    if (inView && rows.length > 0) {
      onScrollEndRef.current?.();
    }
  }, [inView, rows]);

  React.useLayoutEffect(() => {
    if (onScrollEnd) {
      onScrollEndRef.current = onScrollEnd;
    }
  }, [onScrollEnd]);

  return ref;
}
