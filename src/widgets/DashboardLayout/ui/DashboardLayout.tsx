import { Outlet } from "react-router";
import { cDashboardLayout as styles } from "@/shared/styles";
import { Sidebar } from "./Sidebar";

/** Signed-in app shell: sidebar navigation + routed page. */
export const DashboardLayout = () => (
  <div className={styles.layout}>
    <Sidebar />
    <main className={styles.content}>
      <Outlet />
    </main>
  </div>
);
