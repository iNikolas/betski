import React from "react";

import { cn } from "@/utils/helpers";
import { navigation } from "@/config/navigation";

import { Item } from "./components/item";

export function Navigation({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  return (
    <nav
      className={cn(
        "font-medium leading-[0.95] text-[2rem] xs:text-[3rem] xl:text-[14px] text-primary flex flex-col xl:flex-row gap-y-7 xs:gap-y-8 items-center xl:text-secondary-content/30 gap-x-4",
        className
      )}
      {...props}
    >
      {navigation.map((record) => (
        <Item
          className={cn(record.desktopHidden && "xl:hidden")}
          key={record.route}
          href={record.route}
        >
          {record.name}
        </Item>
      ))}
    </nav>
  );
}
