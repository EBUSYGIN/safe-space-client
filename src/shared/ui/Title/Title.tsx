import cn from "classnames";
import { createElement, memo } from "react";

import styles from "./Title.module.css";
import type { TitleProps } from "./Title.types";

export const Title = memo(
  ({ children, className, color = "white", tag, size }: TitleProps) => {
    return createElement(
      tag,
      {
        className: cn(styles.title, styles[size], styles[color], className),
      },
      children,
    );
  },
);
