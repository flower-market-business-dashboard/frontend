import type { ReactNode } from "react";
import { cn, splitThousands } from "@/shared/lib";
import { cMoneyValue as styles } from "@/shared/styles";

interface MoneyValueProps {
  value: number;
  currency?: string;
  /** "lg" — the hero metric of a dashboard. */
  size?: "md" | "lg";
  /** Right after the number: a trend arrow, "/month", "= 5 clients". */
  suffix?: ReactNode;
  className?: string;
}

/** Big light number with the thousands set smaller: ₴ 1 018,000 */
export const MoneyValue = ({
  value,
  currency = "₴",
  size = "md",
  suffix,
  className,
}: MoneyValueProps) => {
  const { main, rest } = splitThousands(value);

  return (
    <p className={cn(styles.value, size === "lg" && styles.large, className)}>
      <span className={styles.minor}>{currency}</span>
      <span className={styles.main}>{main}</span>
      {rest && <span className={styles.minor}>{rest}</span>}
      {suffix && <span className={styles.suffix}>{suffix}</span>}
    </p>
  );
};
