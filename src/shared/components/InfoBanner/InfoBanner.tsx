import type { ReactNode } from "react";
import { cInfoBanner as styles } from "@/shared/styles";

/** Highlighted strip for time-sensitive context ("8 March in 8 days"). */
export const InfoBanner = ({ title, children }: { title: ReactNode; children: ReactNode }) => (
  <div className={styles.banner} role="status">
    <strong className={styles.title}>{title}</strong>
    <span>{children}</span>
  </div>
);
