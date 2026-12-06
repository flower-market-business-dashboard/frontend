import { Outlet } from "react-router";
import { Sidebar } from "./Sidebar";
import styles from "./DashboardLayout.module.css";

/** Signed-in app shell: sidebar navigation + routed page. */
export const DashboardLayout = () => (
  <div className={styles.layout}>
    <Sidebar />
    <main className={styles.content}>
      <Outlet />
    </main>
  </div>
);
