import { cn } from "@/shared/lib";
import { cLegend as styles } from "@/shared/styles";

export interface LegendItem {
  label: string;
  color: string;
}

interface LegendProps {
  items: LegendItem[];
  /** "line" for line charts, "square" for bars. */
  marker?: "line" | "square";
  className?: string;
}

export const Legend = ({ items, marker = "square", className }: LegendProps) => (
  <ul className={cn(styles.legend, className)}>
    {items.map((item) => (
      <li key={item.label} className={styles.item}>
        <span
          className={cn(styles.marker, marker === "line" ? styles.line : styles.square)}
          style={{ background: item.color }}
          aria-hidden
        />
        {item.label}
      </li>
    ))}
  </ul>
);
