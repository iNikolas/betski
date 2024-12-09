import React from "react";

import { cn } from "@/utils/helpers";

import { Logo } from "../logo";
import { Copyright } from "../copyright";
import { Socials } from "./components/socials";

export function Footer({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  return (
    <footer
      className={cn(
        "bg-base-150 border-t-2 border-secondary-content/10 px-5 pt-5 pb-[26px] md:pt-8 md:pb-10",
        className
      )}
      {...props}
    >
      <div className="mx-auto w-full max-w-[1216px] md:flex justify-between items-center">
        <Socials className="order-2 max-lg:mb-5" />
        <div>
          <Logo className="mb-2.5" />
          <Copyright className="text-secondary-content/60" />
        </div>
      </div>
    </footer>
  );
}
