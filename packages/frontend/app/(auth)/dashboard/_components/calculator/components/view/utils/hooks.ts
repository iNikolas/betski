import React from "react";
import { useSearchParams, useRouter } from "next/navigation";

import { roiCalculatorElementId } from "@/config/navigation";

import { useViewStore } from "../../../store";
import { views } from "../../../config/constants";

export function useAutomaticViewSwap() {
  const { viewChanged } = useViewStore();

  const params = useSearchParams();
  const router = useRouter();

  React.useEffect(() => {
    const view = params.get("view");
    if (view === roiCalculatorElementId) {
      viewChanged(views.roi);

      const updatedParams = new URLSearchParams(params.toString());
      updatedParams.delete("view");
      router.push(`?${updatedParams.toString()}#${roiCalculatorElementId}`);
    }
  }, [params, router, viewChanged]);
}
