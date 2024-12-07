import React from "react";

import { cn } from "@/utils/helpers";

import { HamburgerButton } from "./components/hamburger-button";
import { MobileMenu } from "../mobile-menu";
import { Navigation } from "./components/navigation";
import { Statistic } from "./components/statistic";
import { Logo } from "../logo";

export function Header({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  return (
    <header
      className={cn(
        "relative bg-base-300 border-b border-secondary-content/10 pb-3.5 xs:px-4",
        className
      )}
      {...props}
    >
      <div className="w-full max-w-[1296px] mx-auto flex flex-col items-center xs:flex-row gap-3 xs:gap-6">
        <Logo className="max-xs:hidden mt-2 mb-[9px] mx-2.5" />
        <Navigation className="max-lg:hidden ml-2" />
        <Statistic />
        <div className="max-xs:w-full flex items-center justify-between max-xs:px-4">
          <Logo className="xs:hidden mt-2 mb-[9px] mx-2.5" />
          <div className="flex gap-4">
            <button type="button" className="btn btn-primary min-w-36">
              Buy now
            </button>
            <HamburgerButton className="lg:hidden" />
          </div>
        </div>
      </div>
      <MobileMenu />
    </header>
  );
}
