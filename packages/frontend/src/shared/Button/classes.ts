import styles from "./Button.module.scss";
import { ButtonSize, ButtonVariant } from "./types";

export const variantClasses: Record<ButtonVariant, string> = {
  [ButtonVariant.SOLID]: styles.solid,
  [ButtonVariant.CLEAR]: styles.clear,
};

export const sizeClasses: Record<ButtonSize, string> = {
  [ButtonSize.L]: styles.sizeL,
  [ButtonSize.M]: styles.sizeM,
  [ButtonSize.S]: styles.sizeS,
};
