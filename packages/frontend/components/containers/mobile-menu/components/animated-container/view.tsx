"use client";

import React from "react";
import { motion, AnimatePresence, HTMLMotionProps } from "framer-motion";

import { cn } from "@/utils/helpers";
import { useNavbarOpenStore } from "@/components/containers/header/store";

import { animations } from "./config/constants";

export function AnimatedContainer({
  className,
  ...props
}: HTMLMotionProps<"section">) {
  const { open } = useNavbarOpenStore();

  return (
    <AnimatePresence>
      {open && (
        <motion.section
          className={cn(
            "absolute z-50 bottom-0 left-1/2 bg-base-100 w-full border border-secondary-content/10 rounded-b-[11px] px-4 xs:px-[33px] lg:hidden shadow-lg max-h-[calc(100vh-106px)] sm:max-h-[calc(100vh-81px)] overflow-y-auto",
            className
          )}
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
