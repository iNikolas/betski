import { MotionProps } from "motion/react";

export const animations: MotionProps["variants"] = {
  initial: {
    opacity: 0,
    y: "110%",
    x: "-50%",
    scale: 0.95,
  },
  animate: {
    opacity: 1,
    x: "-50%",
    y: "100%",
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.8, 0.25, 1],
    },
  },
  exit: {
    opacity: 0,
    y: "110%",
    scale: 0.95,
    transition: {
      duration: 0.5,
      ease: [0.4, 0.0, 0.2, 1],
    },
  },
};
