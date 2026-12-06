import cn from "classnames";

import styles from "./Textarea.module.css";
import type { ITextareaProps } from "./Textarea.types";

export function Textarea({ className, ...props }: ITextareaProps) {
  return (
    <textarea className={cn(styles.textarea, className)} {...props}></textarea>
  );
}
