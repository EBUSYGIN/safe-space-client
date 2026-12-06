import { Icon } from "@/shared/ui";
import cn from "classnames";
import { NavLink } from "react-router";

import styles from "./NavItem.module.css";
import type { INavProps } from "./NavItem.types";

export function NavItem({ label, href, icon, className }: INavProps) {
  const IconComponent = icon ? Icon[icon] : null;

  return (
    <NavLink
      to={href}
      className={({ isActive }) =>
        cn(styles.nav, className, { [styles.active]: isActive })
      }
    >
      {IconComponent && <IconComponent className={styles.icon} />}
      <span>{label ? label : ""}</span>
    </NavLink>
  );
}
