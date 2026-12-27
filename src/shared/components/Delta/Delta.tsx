import type { ReactNode } from "react";
import { cn, formatPercent } from "@/shared/lib";
import { cDelta as styles } from "@/shared/styles";
import { ArrowDownIcon, ArrowUpIcon } from "@/shared/ui";

interface DeltaProps {
  /** Change in percent; sign decides the arrow. */
  value: number;
  /** Profit going up is good, write-offs going up are bad. */
  positiveIsGood?: boolean;
  /** "arrow" — next to a big number; "text" — "45% vs Feb 2025". */
  variant?: "arrow" | "text";
  /** Comparison text after the value: "vs Feb 2025". */
  children?: ReactNode;
  className?: string;
}

export const Delta = ({
  value,
  positiveIsGood = true,
  variant = "text",
  children,
  className,
}: DeltaProps) => {
  const isUp = value >= 0;
  const isGood = isUp === positiveIsGood;
  const classes = cn(styles.delta, isGood ? styles.good : styles.bad, className);

  if (variant === "arrow") {
    const Arrow = isUp ? ArrowUpIcon : ArrowDownIcon;
    return (
      <span className={classes} role="img" aria-label={isUp ? "increased" : "decreased"}>
        <Arrow size={14} strokeWidth={2} />
      </span>
    );
  }

  return (
    <span className={classes}>
      {formatPercent(Math.abs(value))} {children}
    </span>
  );
};
