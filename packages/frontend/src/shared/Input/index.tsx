import { ChangeEvent, forwardRef, InputHTMLAttributes } from "react";
import styles from "./Input.module.scss";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  isDisabled?: boolean;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  isError?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (props, forwardRef) => {
    const {
      type = "text",
      value,
      name,
      placeholder,
      isDisabled,
      onChange,
      className = "",
      onBlur,
      min,
      max,
    } = props;

    return (
      <input
        onBlur={onBlur}
        ref={forwardRef}
        className={`${styles.input} ${className} ${isDisabled ? styles.disabled : ""}`}
        type={type}
        max={max}
        min={min}
        value={value}
        name={name}
        placeholder={placeholder}
        onChange={onChange}
        disabled={isDisabled}
        autoComplete={"off"}
      />
    );
  }
);

Input.displayName = "Input";
