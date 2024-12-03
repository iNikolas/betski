import st from "./Flex.module.scss";
import { FlexAlign, FlexDirection, FlexJustify } from "./types";

export const justifyClasses: Record<FlexJustify, string> = {
  start: st.justifyStart,
  center: st.justifyCenter,
  end: st.justifyEnd,
  between: st.justifyBetween,
};

export const alignClasses: Record<FlexAlign, string> = {
  start: st.alignStart,
  center: st.alignCenter,
  end: st.alignEnd,
  stretch: st.alignStretch,
  initial: st.alignInitial,
};

export const directionClasses: Record<FlexDirection, string> = {
  row: st.directionRow,
  column: st.directionColumn,
};

export const gapClasses: Record<number, string> = {
  2: st.gap2,
  4: st.gap4,
  6: st.gap6,
  8: st.gap8,
  12: st.gap12,
  16: st.gap16,
  20: st.gap20,
  24: st.gap24,
  32: st.gap32,
};
