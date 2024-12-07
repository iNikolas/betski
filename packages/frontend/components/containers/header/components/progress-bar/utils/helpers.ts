import { approximateBarSizes } from "../config/constants";

export function getBarSize(width: number): number {
  if (width >= approximateBarSizes.desktop.threshold) {
    return approximateBarSizes.desktop.size;
  } else if (width >= approximateBarSizes.tablet.threshold) {
    return approximateBarSizes.tablet.size;
  } else {
    return approximateBarSizes.mobile.size;
  }
}
