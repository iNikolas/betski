import React from "react";

import { useWidth } from "@/utils/hooks";

export function useScale(
  contentRef: React.MutableRefObject<HTMLDivElement | null>,
  boundaryRef: React.MutableRefObject<HTMLDivElement | null>
) {
  const [maxWidth, setMaxWidth] = React.useState(0);
  const boundaryWidth = useWidth(boundaryRef);

  React.useEffect(() => {
    const newMaxWidth = contentRef.current?.scrollWidth ?? 0;
    if (newMaxWidth > maxWidth) {
      setMaxWidth(newMaxWidth);
    }
  }, [maxWidth, contentRef]);

  return !!maxWidth && !!boundaryWidth && maxWidth > boundaryWidth * 0.95
    ? 0.8 * (1 - (maxWidth - boundaryWidth) / boundaryWidth)
    : 1;
}
