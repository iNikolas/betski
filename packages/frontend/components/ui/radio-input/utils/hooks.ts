import React from "react";

import { useWidth } from "@/utils/hooks";

import { gapPx } from "../config/constants";

export function useScale(
  contentRef: React.MutableRefObject<HTMLDivElement | null>,
  boundaryRef: React.MutableRefObject<HTMLDivElement | null>
) {
  const [scale, setScale] = React.useState(1);
  const [dimensions, setDimensions] = React.useState({
    maxWidth: 0,
    iconWidth: 0,
  });

  const boundaryWidth = useWidth(boundaryRef);

  React.useEffect(() => {
    setDimensions({
      maxWidth: contentRef.current?.scrollWidth ?? 0,
      iconWidth:
        contentRef.current?.querySelector<HTMLImageElement>("img")
          ?.naturalWidth ?? 0,
    });
  }, [contentRef]);

  React.useEffect(() => {
    const { maxWidth, iconWidth } = dimensions;
    const computedBoundaryWidth = boundaryWidth - iconWidth - gapPx;
    const computedMaxWidth = maxWidth - iconWidth - gapPx;

    if (maxWidth && boundaryWidth) {
      setScale(
        computedMaxWidth > computedBoundaryWidth * 0.75
          ? (computedBoundaryWidth * 0.7) / computedMaxWidth
          : 1
      );
    }
  }, [boundaryWidth, dimensions]);

  return scale;
}
