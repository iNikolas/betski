import React from "react";

import { cn } from "@/utils/helpers";
import { roiCalculatorElementId } from "@/config/navigation";

import { View } from "./components/view";
import { views } from "./config/constants";
import { SelectButton } from "./components/select-button";

export function Calculator({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  return (
    <section
      id={roiCalculatorElementId}
      className={cn(
        "border border-secondary-content/10 bg-base-180 rounded-lg max-w-[588px] w-full max-lg:mx-auto",
        className
      )}
      {...props}
    >
      <div className="p-1 flex gap-1">
        {Object.values(views).map((view) => (
          <SelectButton key={view}>{view}</SelectButton>
        ))}
      </div>
      <div className="px-[18px] pt-[22px] pb-6">
        <View />
      </div>
    </section>
  );
}
