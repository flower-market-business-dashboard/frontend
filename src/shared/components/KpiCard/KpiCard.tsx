import type { ReactNode } from "react";
import { cn } from "@/shared/lib";
import { Card } from "../Card/Card";
import styles from "./KpiCard.module.css";

interface KpiCardProps {
  title: ReactNode;
  subtitle?: ReactNode;
  value: ReactNode;
  /** "lg" — the hero metric of a dashboard. */
  size?: "md" | "lg";
  /** Usually a <Delta />. */
  delta?: ReactNode;
  /** Muted explanation lines under the value. */
  notes?: ReactNode[];
  /** Pinned to the bottom of the card (e.g. <StatList />). */
  footer?: ReactNode;
  to?: string;
  className?: string;
}

export const KpiCard = ({
  title,
  subtitle,
  value,
  size = "md",
  delta,
  notes,
  footer,
  to,
  className,
}: KpiCardProps) => (
  <Card title={title} subtitle={subtitle} to={to} className={cn(styles.kpi, className)}>
    <p className={cn(styles.value, size === "lg" && styles.large)}>{value}</p>
    {delta && <div className={styles.delta}>{delta}</div>}
    {notes?.map((note, i) => (
      <p key={i} className={styles.note}>
        {note}
      </p>
    ))}
    {footer && <div className={styles.footer}>{footer}</div>}
  </Card>
);
