"use client";

import React from "react";

import { useViewStore } from "../../store";
import { views } from "../../config/constants";
import { RoiView } from "./components/roi-view";
import { useAutomaticViewSwap } from "./utils/hooks";
import { DividentsView } from "./components/dividents-view";

export function View() {
  const { view } = useViewStore();

  useAutomaticViewSwap();

  return (
    <>
      {view === views.divident && <DividentsView />}
      {view === views.roi && <RoiView />}
    </>
  );
}
