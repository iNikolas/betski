"use client";

import React from "react";
import { motion, AnimatePresence, HTMLMotionProps } from "framer-motion";

import { cn } from "@/utils/helpers";
import { useNavbarOpenStore } from "@/components/containers/header/store";

import { animations } from "./config/constants";
import { useHandleClose } from "../../utils/hooks";

export function MobileMenuOverlay({
  className,
  ...props
}: HTMLMotionProps<"div">) {
  const { open, stateToggled } = useNavbarOpenStore();

  useHandleClose();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className={cn(
            "absolute z-40 inset-0 w-full h-full bg-black/50 xl:hidden",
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
