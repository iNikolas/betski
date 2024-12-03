import { sizeClasses, variantClasses } from "./classes";
import { ButtonProps, ButtonVariant } from "./types";

import st from "./Button.module.scss";

export const Button = (props: ButtonProps) => {
  const {
    isDisabled = false,
    className = "",
    children,
    variant = ButtonVariant.SOLID,
    size = "",
    onClick,
    ...otherProps
  } = props;

  const classes = [
    className,
    variantClasses[variant],
    size && sizeClasses[size],
    isDisabled ? st.disabled : "",
  ].join(" ");

  return (
    <button
      className={` ${st.button} ${classes}`}
      onClick={onClick}
      disabled={isDisabled}
      {...otherProps}
    >
      {children}
    </button>
  );
};
