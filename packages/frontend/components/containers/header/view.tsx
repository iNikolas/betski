"use client";

import React from "react";
import Link from "next/link";

import { cn } from "@/utils/helpers";
import { buyTokenElementId, routes } from "@/config/navigation";

import { Logo } from "../logo";
import { MobileMenu } from "../mobile-menu";
import { Statistic } from "./components/statistic";
import { Navigation } from "./components/navigation";
import { HamburgerButton } from "./components/hamburger-button";
import { usePrivy } from "@privy-io/react-auth";

export function Header({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  const { authenticated } = usePrivy();
  return (
    <header
      className={cn(
        "relative bg-base-300 border-b border-secondary-content/10 pb-3.5 xs:px-4",
        className
      )}
      {...props}
    >
      <div className="w-full max-w-[1296px] mx-auto flex flex-col items-center xs:flex-row gap-3 xs:gap-6">
        <Logo showCaption className="max-xs:hidden mt-2 mb-[9px] mx-2.5" />
        <Navigation className="max-xl:hidden ml-2" />
        <Statistic />
        <div className="max-xs:w-full flex items-center justify-between max-xs:px-4">
          <Logo className="xs:hidden mt-2 mb-[9px] mx-2.5" />
          <div className="flex gap-4">
            <Link
              href={
                authenticated
                  ? `${routes.dashboard}#${buyTokenElementId}`
                  : `${routes.login}`
              }
            >
              <button type="button" className="btn btn-primary min-w-36">
                {authenticated ? "Buy token" : "Login"}
              </button>
            </Link>
            <HamburgerButton className="xl:hidden" />
          </div>
        </div>
      </div>
      <MobileMenu />
    </header>
  );
}
