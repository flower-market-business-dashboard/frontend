import type { ReactNode } from "react";
import { cKpiCard as styles } from "@/shared/styles";
import { Card } from "../Card/Card";
import { MoneyValue } from "../MoneyValue/MoneyValue";

interface KpiCardProps {
  title: string;
  value: number;
  /** Right after the number: a trend arrow, "/month", "= 5 clients". */
  suffix?: ReactNode;
  /** Centered under the number, usually a <Delta />. */
  delta?: ReactNode;
  /** Explanation line at the bottom of the card. */
  note?: ReactNode;
  to?: string;
  className?: string;
}

export const KpiCard = ({ title, value, suffix, delta, note, to, className }: KpiCardProps) => (
  <Card variant="compact" title={title} to={to} className={className}>
    <div className={styles.body}>
      <MoneyValue value={value} suffix={suffix} />
      {delta && <p className={styles.delta}>{delta}</p>}
    </div>
    {note && <p className={styles.note}>{note}</p>}
  </Card>
);
