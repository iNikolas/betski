import React from "react";

import { useSize } from "@/utils/hooks";
import { useCurrentSeedRoundQueryData } from "@/utils/hooks/queries";

export function useBarsFillingPercentages({
  width,
  numBars,
}: {
  width: number;
  numBars: number;
}) {
  const { data } = useCurrentSeedRoundQueryData();
  const progress =
    data && data.totalTokens ? data.soldTokens / data.totalTokens : 0;

  const barsFillingPercentages = React.useMemo(() => {
    if (width <= 0) {
      return [];
    }

    const oneBarProgress = 1 / numBars;

    return Array.from({ length: numBars }, (_, index) => {
      const progressToFillRemained = progress - oneBarProgress * index;
      return (
        ((progressToFillRemained > 0
          ? Math.min(oneBarProgress, progressToFillRemained)
          : 0) *
          100) /
        oneBarProgress
      );
    });
  }, [numBars, progress, width]);

  return barsFillingPercentages;
}

export function useWidth(
  target: React.MutableRefObject<HTMLDivElement | null>
) {
  const size = useSize(target);

  return size?.width ?? 0;
}
