import { MotionProps } from "motion/react";

export const animations: MotionProps["variants"] = {
  initial: {
    opacity: 0,
  },
  animate: {
    opacity: 1,
  },
  exit: {
    opacity: 0,
  },
};
