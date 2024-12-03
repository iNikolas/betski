import { ButtonHTMLAttributes } from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  isDisabled?: boolean;
  className?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export const enum ButtonVariant {
  SOLID = "solid",
  CLEAR = "clear",
}

export const enum ButtonSize {
  L = "sizeL",
  M = "sizeM",
  S = "sizeS",
}
