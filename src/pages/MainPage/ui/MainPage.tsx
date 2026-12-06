import { LogoutButton } from "@/features/auth/logout";
import { ROUTES } from "@/shared/config";
import { TextLink } from "@/shared/ui";
import styles from "./MainPage.module.css";

/** Placeholder for the dashboard ("Main SCREEN" in the design). */
export const MainPage = () => (
  <div className={styles.page}>
    <div className={styles.topRight}>
      <TextLink to={ROUTES.selectRole}>Switch user</TextLink>
      <LogoutButton />
    </div>
    <h1 className={styles.title}>Main screen</h1>
  </div>
);
