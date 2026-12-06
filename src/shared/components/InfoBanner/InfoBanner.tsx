import type { ReactNode } from "react";
import styles from "./InfoBanner.module.css";

/** Thin muted strip for time-sensitive context ("8 March in 8 days"). */
export const InfoBanner = ({ title, children }: { title: ReactNode; children: ReactNode }) => (
  <div className={styles.banner} role="status">
    <strong className={styles.title}>{title}</strong>
    <span>{children}</span>
  </div>
);
