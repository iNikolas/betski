import React from "react";
import Link from "next/link";
import { HTMLMotionProps } from "framer-motion";

import { socials } from "@/config/navigation";
import { Copyright } from "@/components/containers/copyright";

import { Navigation } from "../header/components/navigation";
import { AnimatedContainer } from "./components/animated-container";

export function MobileMenu({ ...props }: HTMLMotionProps<"section">) {
  return (
    <AnimatedContainer {...props}>
      <Navigation className="mt-[66px] xs:mt-[78px] mb-[97px] xs:mb-[117px]" />
      <div className="border-t border-secondary-content/20" />
      <section className="mt-[22px] xs:mt-[26px] mb-[30px] xs:mb-8 flex justify-between items-center flex-wrap gap-4">
        <Copyright />
        <div className="flex gap-3 items-center">
          {socials.map((social) => (
            <Link key={social.name} href={social.link} target="_blank">
              <social.Icon />
            </Link>
          ))}
        </div>
      </section>
    </AnimatedContainer>
  );
}
