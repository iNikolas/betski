"use client";

import React from "react";
import { MotionConfig, motion, HTMLMotionProps } from "framer-motion";

import { cn } from "@/utils/helpers";

import { Line } from "./components/line";
import { variants } from "./config/constants";
import { useNavbarOpenStore } from "../../store";

export function HamburgerButton({
  className,
  ...props
}: HTMLMotionProps<"button">) {
  const { open, stateToggled } = useNavbarOpenStore();

  return (
    <MotionConfig
      transition={{
        duration: 0.5,
        ease: "easeInOut",
      }}
    >
      <motion.button
        initial={false}
        animate={open ? "open" : "closed"}
        onClick={stateToggled}
        className={cn(
          "btn relative p-0 w-[38px] border border-primary/10 transition-all rounded-xl",
          open ? "bg-primary/10" : "bg-accent-alt",
          className
        )}
        {...props}
      >
        <Line variants={variants.top} style={{ y: "-50%", top: "35%" }} />
        <Line variants={variants.middle} style={{ top: "50%", y: "-50%" }} />
        <Line variants={variants.bottom} style={{ y: "50%", bottom: "35%" }} />
      </motion.button>
    </MotionConfig>
  );
}
