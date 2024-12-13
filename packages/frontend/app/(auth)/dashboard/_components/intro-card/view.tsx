import React from "react";
import Link from "next/link";

import { cn } from "@/utils/helpers";
import { Card } from "@/components/ui/card";
import { buyTokenElementId } from "@/config/navigation";

import { FundsRaised } from "./components/funds-raised";

export function IntroCard({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  return (
    <Card className={cn("px-4 py-7", className)} {...props}>
      <h2 className="mb-2">
        Total Funds Raised: <FundsRaised /> USD
      </h2>
      <p className="mb-[22px] text-[15px] sm:text-[1rem] max-w-[576px]">
        Secure your spot in the seed round, step into the role of a casino
        owner, and earn a share of the profits from every bet placed
      </p>
      <Link href={`#${buyTokenElementId}`}>
        <button className="btn btn-primary min-w-[118px]" type="button">
          Buy token
        </button>
      </Link>
    </Card>
  );
}
