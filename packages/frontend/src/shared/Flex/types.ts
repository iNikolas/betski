import { DetailedHTMLProps, HTMLAttributes, ReactNode } from "react";

export type FlexJustify = "start" | "center" | "end" | "between";
export type FlexAlign = "start" | "center" | "end" | "stretch" | "initial";
export type FlexDirection = "row" | "column";

type DivProps = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
>;

export interface FlexProps extends DivProps {
  className?: string;
  children: ReactNode;
  justify?: FlexJustify;
  align?: FlexAlign;
  direction: FlexDirection;
  fullWidth?: boolean;
  gap?: number;
}
