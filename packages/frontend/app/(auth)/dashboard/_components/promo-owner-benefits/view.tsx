import React from "react";

import { cn } from "@/utils/helpers";
import { BlurCard } from "@/components/ui/blur-card";

import { Flex } from "./components/flex";
import { Point } from "./components/point";
import { DashedLine } from "./components/dashed-line";

export function PromoOwnerBenefits({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  return (
    <section
      className={cn("w-full mx-auto max-w-content", className)}
      {...props}
    >
      <h3 className="mb-5">Become a Casino Owner!</h3>
      <BlurCard className="py-[42px]">
        <Flex className="lg:flex-row lg:items-end mx-auto max-w-max">
          <DashedLine className="border-r left-1/2 top-[36px] h-[calc(100%-36px)] xs:hidden" />
          <DashedLine className="border-t left-1/2 -translate-x-1/2 bottom-[5px] w-[calc(3*223px+3*64px)] max-lg:hidden" />
          <Flex className="xs:flex-row items-end">
            <DashedLine className="border-t left-1/2 -translate-x-1/2 bottom-[5px] w-[calc(223px+64px)] hidden xs:block lg:hidden" />
            <Point>Multi Billion dollar industry</Point>
            <Point>Earn a share of the profits from every bet placed</Point>
          </Flex>
          <Flex className="xs:flex-row items-end">
            <DashedLine className="border-t left-1/2 -translate-x-1/2 bottom-[5px] w-[calc(223px+64px)] hidden xs:block lg:hidden" />
            <Point>Be the player, Be the Casino, Be Betski.</Point>
            <Point>Passive Income</Point>
          </Flex>
        </Flex>
      </BlurCard>
    </section>
  );
}
