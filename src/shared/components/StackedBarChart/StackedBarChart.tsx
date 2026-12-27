import type { CSSProperties } from "react";
import { cStackedBarChart as styles } from "@/shared/styles";

export interface StackSegment<K extends string> {
  id: K;
  label: string;
  color: string;
}

export interface StackedBarRow<K extends string> {
  id: string;
  label: string;
  values: Record<K, number>;
}

interface StackedBarChartProps<K extends string> {
  segments: StackSegment<K>[];
  rows: StackedBarRow<K>[];
  formatTotal?: (value: number) => string;
  formatValue?: (value: number) => string;
}

/** Horizontal bars split into segments; rows are rendered in the given order. */
export const StackedBarChart = <K extends string>({
  segments,
  rows,
  formatTotal = String,
  formatValue = String,
}: StackedBarChartProps<K>) => {
  const totals = rows.map((row) => segments.reduce((sum, s) => sum + (row.values[s.id] ?? 0), 0));
  const max = Math.max(...totals, 1);

  return (
    <ul className={styles.chart}>
      {rows.map((row, rowIndex) => {
        const total = totals[rowIndex];
        return (
          <li
            key={row.id}
            className={styles.row}
            style={{ "--row-index": rowIndex } as CSSProperties}
          >
            <span className={styles.label}>{row.label}</span>
            <span className={styles.track}>
              <span className={styles.bar} style={{ width: `${(total / max) * 100}%` }}>
                {segments.map((segment) => {
                  const value = row.values[segment.id] ?? 0;
                  if (!value) return null;
                  return (
                    <span
                      key={segment.id}
                      className={styles.segment}
                      style={{ flexGrow: value, background: segment.color }}
                      title={`${segment.label}: ${formatValue(value)}`}
                    />
                  );
                })}
              </span>
              <span className={styles.total}>{formatTotal(total)}</span>
            </span>
          </li>
        );
      })}
    </ul>
  );
};
