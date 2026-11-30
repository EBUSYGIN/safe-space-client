import { Icon } from "@/shared/ui";
import { Link } from "react-router";
import { navigationItems } from "../../config/menu.config";
import { NavItem } from "../NavItem/NavItem";

import styles from "./Sidebar.module.css";

export function Sidebar() {
  return (
    <nav className={styles.sidebar}>
      <Link to={"/"} className={styles.logo}>
        <Icon.Logo />
      </Link>
      <div className={styles.menu}>
        {navigationItems.map((item) => (
          <NavItem
            key={item.href}
            label={item.label}
            icon={item.icon}
            href={item.href}
          />
        ))}
      </div>
    </nav>
  );
}
