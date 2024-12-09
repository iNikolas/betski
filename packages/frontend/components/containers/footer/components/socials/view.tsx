"use client";

import React from "react";
import Link from "next/link";
import { useMediaQuery } from "react-responsive";
import { motion, AnimatePresence } from "framer-motion";

import { cn } from "@/utils/helpers";
import { customBreakpoints } from "@/theme";
import { socials } from "@/config/navigation";
import ChevronBottomIcon from "@/assets/icons/chevron-bottom.svg";

import { listVariants } from "./config/constants";

export function Socials({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  const [open, setOpen] = React.useState(false);

  const gtMd = useMediaQuery({
    query: `(min-width: ${customBreakpoints.md}px)`,
  });

  return (
    <section className={cn("md:flex gap-12", className)} {...props}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex max-md:w-full justify-between items-center cursor-pointer md:cursor-default text-secondary-content font-medium text-[14px] leading-[1.429]"
      >
        Socials
        <motion.div animate={{ rotate: open ? 90 : 0 }} className="md:hidden">
          <ChevronBottomIcon />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {(open || gtMd) && (
          <motion.div
            className={cn(
              "flex flex-wrap gap-[18px] w-full overflow-hidden md:size-auto md:!mt-0"
            )}
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={listVariants}
          >
            {socials.map((social) => (
              <Link
                className="text-[14px] text-secondary-content/60 md:text-base-525/40 leading-[1.428]"
                key={social.name}
                href={social.link}
              >
                {social.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
