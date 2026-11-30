import { Sidebar } from "@/widgets/sidebar";
import { Outlet } from "react-router";

import styles from "./AppLayout.module.css";

export function AppLayout() {
  return (
    <div className={styles.layout}>
      <div className="sidebarWrapper">
        <Sidebar />
      </div>
      <Outlet />
    </div>
  );
}
