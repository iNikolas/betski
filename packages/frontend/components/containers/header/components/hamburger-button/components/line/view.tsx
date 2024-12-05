import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";

import { cn } from "@/utils/helpers";

export function Line({ className, style, ...props }: HTMLMotionProps<"span">) {
  return (
    <motion.span
      className={cn(
        "absolute w-3 h-[1.5px] bg-primary rounded-full",
        className
      )}
      style={{ x: "-50%", left: "50%", ...style }}
      {...props}
    />
  );
}
