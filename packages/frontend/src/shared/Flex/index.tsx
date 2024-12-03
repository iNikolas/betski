import {
  alignClasses,
  directionClasses,
  gapClasses,
  justifyClasses,
} from "./classes";
import st from "./Flex.module.scss";
import { FlexProps } from "./types";

export const Flex = (props: FlexProps) => {
  const {
    children,
    className = "",
    justify = "start",
    align = "center",
    direction = "row",
    gap = 0,
    fullWidth,
  } = props;

  const classes = [
    className,
    justifyClasses[justify],
    alignClasses[align],
    directionClasses[direction],
    gapClasses[gap],
    fullWidth && st.fullWidth,
  ].join(" ");

  return <div className={`${st.flex} ${classes}`}>{children}</div>;
};
