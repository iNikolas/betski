import React from "react";

export interface ProfileStatsProps
  extends React.HTMLAttributes<HTMLParagraphElement> {
  Icon: React.FC<React.SVGProps<SVGElement>>;
}
