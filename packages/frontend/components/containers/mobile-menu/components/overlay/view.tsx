"use client";

import React from "react";
import { motion, AnimatePresence, HTMLMotionProps } from "framer-motion";

import { cn } from "@/utils/helpers";
import { useNavbarOpenStore } from "@/components/containers/header/store";

import { animations } from "./config/constants";
import { useHandleCloseOnEscKeyDown } from "../../utils/hooks";

export function MobileMenuOverlay({
  className,
  ...props
}: HTMLMotionProps<"div">) {
  const { open, stateToggled } = useNavbarOpenStore();

  useHandleCloseOnEscKeyDown();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className={cn(
            "absolute z-40 left-0 top-0 w-full h-full bg-black/50",
            className
          )}
          onClick={stateToggled}
          initial="initial"
          animate="animate"
          exit="exit"
          variants={animations}
          {...props}
        />
      )}
    </AnimatePresence>
  );
}
