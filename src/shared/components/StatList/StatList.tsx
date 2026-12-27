import type { ReactNode } from "react";
import { cStatList as styles } from "@/shared/styles";

export interface StatItem {
  label: string;
  value: ReactNode;
}

/** Column of small label/value pairs, e.g. Revenue · Margin · Before write-offs. */
export const StatList = ({ items }: { items: StatItem[] }) => (
  <dl className={styles.list}>
    {items.map((item) => (
      <div key={item.label}>
        <dt className={styles.label}>{item.label}</dt>
        <dd className={styles.value}>{item.value}</dd>
      </div>
    ))}
  </dl>
);
