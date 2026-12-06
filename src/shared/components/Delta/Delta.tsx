import type { ReactNode } from "react";
import { cn, formatPercent } from "@/shared/lib";
import { ArrowDownIcon, ArrowUpIcon } from "@/shared/ui";
import styles from "./Delta.module.css";

interface DeltaProps {
  /** Change in percent; sign decides the arrow. */
  value: number;
  /** Profit going up is good, write-offs going up are bad. */
  positiveIsGood?: boolean;
  /** Comparison text after the value: "vs Feb 2025". */
  children?: ReactNode;
  className?: string;
}

export const Delta = ({ value, positiveIsGood = true, children, className }: DeltaProps) => {
  const isUp = value >= 0;
  const isGood = isUp === positiveIsGood;
  const Arrow = isUp ? ArrowUpIcon : ArrowDownIcon;

  return (
    <p className={cn(styles.delta, isGood ? styles.good : styles.bad, className)}>
      <Arrow size={11} strokeWidth={2} />
      {formatPercent(Math.abs(value))}
      {children && <span> {children}</span>}
    </p>
  );
};
