import type { ReactNode } from "react";
import { EXTERNAL_LINKS } from "@/shared/config";
import { cAuthLayout as styles } from "@/shared/styles";

interface AuthLayoutProps {
  children: ReactNode;
  /** Slot in the top-right corner (e.g. Exit button). */
  topRight?: ReactNode;
  /** Terms of Service / Privacy Policy links at the bottom. */
  withFooter?: boolean;
}

export const AuthLayout = ({ children, topRight, withFooter = false }: AuthLayoutProps) => (
  <div className={styles.page}>
    {topRight && <div className={styles.topRight}>{topRight}</div>}
    <main className={styles.main}>
      <div className={styles.content}>{children}</div>
    </main>
    {withFooter && (
      <footer className={styles.footer}>
        <a href={EXTERNAL_LINKS.termsOfService}>Terms of Service</a>
        <a href={EXTERNAL_LINKS.privacyPolicy}>Privacy Policy</a>
      </footer>
    )}
  </div>
);
