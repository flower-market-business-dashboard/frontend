import styles from "./Divider.module.css";

export const Divider = ({ children }: { children?: string }) => (
  <div className={styles.divider} role="separator">
    {children}
  </div>
);
