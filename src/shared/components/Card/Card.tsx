import type { ReactNode } from "react";
import { Link } from "react-router";
import { cn } from "@/shared/lib";
import { cCard as styles } from "@/shared/styles";
import { ArrowUpRightIcon } from "@/shared/ui";

interface CardProps {
  title?: ReactNode;
  /** Muted text next to the title: "Top 5 of 7". */
  meta?: ReactNode;
  subtitle?: ReactNode;
  /** Drill-down route — renders an arrow in the top-right corner. */
  to?: string;
  /** Right side of the header: legend, "View all" link, ... */
  action?: ReactNode;
  /** "compact" — KPI cards: small title, no border. */
  variant?: "default" | "compact";
  className?: string;
  children?: ReactNode;
}

export const Card = ({
  title,
  meta,
  subtitle,
  to,
  action,
  variant = "default",
  className,
  children,
}: CardProps) => (
  <section className={cn(styles.card, variant === "compact" && styles.compact, className)}>
    {(title || action || to) && (
      <header className={styles.header}>
        <div className={styles.heading}>
          {title && (
            <h2 className={styles.title}>
              {title}
              {meta && <span className={styles.meta}>{meta}</span>}
            </h2>
          )}
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>
        {action && <div className={styles.action}>{action}</div>}
        {to && (
          <Link
            to={to}
            className={styles.drillDown}
            aria-label={typeof title === "string" ? `${title}: details` : "Details"}
          >
            <ArrowUpRightIcon size={14} />
          </Link>
        )}
      </header>
    )}
    {children}
  </section>
);
