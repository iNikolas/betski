"use client";

import React from "react";

import { useViewStore } from "../../store";
import { views } from "../../config/constants";
import { RoiView } from "./components/roi-view";
import { DividentsView } from "./components/dividents-view";

export function View() {
  const { view } = useViewStore();
  return (
    <>
      {view === views.divident && <DividentsView />}
      {view === views.roi && <RoiView />}
    </>
  );
}
