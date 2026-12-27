import { cDivider as styles } from "@/shared/styles";

export const Divider = ({ children }: { children?: string }) => (
  <div className={styles.divider} role="separator">
    {children}
  </div>
);
