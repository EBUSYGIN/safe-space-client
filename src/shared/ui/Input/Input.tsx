import cn from "classnames";

import { useId } from "react";
import { Icon } from "../Icon/Icon";
import styles from "./Input.module.css";
import type { IInputProps } from "./Input.types";

export function Input({
  appearance = "boxed",
  icon,
  placeholder,
  label,
  name,
  ...props
}: IInputProps) {
  const IconComponent = icon && Icon[icon];
  const inputId = useId();

  if (appearance === "unboxed") {
    return (
      <div className={styles.unboxedWrapper}>
        {IconComponent && <IconComponent className={styles.icon} />}
        <label className={styles.label} htmlFor={inputId}>
          {label}
        </label>
        <input
          {...props}
          name={name}
          id={inputId}
          placeholder={placeholder}
          className={cn(styles.input, styles.unboxedInput, styles[appearance])}
        />
      </div>
    );
  }
  return (
    <div className={cn(styles.wrapper)}>
      <label className={styles.label} htmlFor={inputId}>
        {label}
      </label>
      <div className={styles.inputWrapper}>
        {IconComponent && <IconComponent className={styles.icon} />}
        <input
          id={inputId}
          className={cn(styles.input, styles[appearance], {
            [styles.hasIcon]: Boolean(icon),
          })}
          {...props}
        />
      </div>
    </div>
  );
}
