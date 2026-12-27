import type { ReactNode } from "react";
import { cn } from "@/shared/lib";
import { cDataTable as styles } from "@/shared/styles";

export interface DataTableColumn<T> {
  key: string;
  header: ReactNode;
  align?: "left" | "right";
  render: (row: T) => ReactNode;
}

interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  rows: T[];
  getRowKey: (row: T) => string;
  className?: string;
}

export const DataTable = <T,>({ columns, rows, getRowKey, className }: DataTableProps<T>) => (
  <div className={cn(styles.wrapper, className)}>
    <table className={styles.table}>
      <thead>
        <tr>
          {columns.map((col) => (
            <th key={col.key} className={cn(col.align === "right" && styles.right)}>
              {col.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={getRowKey(row)}>
            {columns.map((col) => (
              <td key={col.key} className={cn(col.align === "right" && styles.right)}>
                {col.render(row)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
