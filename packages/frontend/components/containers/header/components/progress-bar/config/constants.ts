import { customBreakpoints } from "@/theme";

const padding = 16;

export const approximateBarSizes = {
  mobile: { threshold: 0, size: 33.5 },
  tablet: { threshold: customBreakpoints.sm - padding, size: 46.4 },
  desktop: { threshold: customBreakpoints.lg - padding, size: 70.19 },
} as const;
