import { MotionProps } from "motion/react";

export const listVariants: MotionProps["variants"] = {
  hidden: {
    opacity: 0,
    height: 0,
    marginTop: 0,
    transition: {
      duration: 0.4,
      ease: [0.6, 0.05, 0.01, 0.99],
    },
  },
  visible: {
    opacity: 1,
    height: "auto",
    marginTop: 14,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.8, 0.25, 1],
    },
  },
};
