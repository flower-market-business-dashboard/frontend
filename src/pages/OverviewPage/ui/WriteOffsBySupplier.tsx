import { Card, Legend, StackedBarChart, type StackSegment } from "@/shared/components";
import { formatCompactMoney, formatMoney } from "@/shared/lib";
import type { OverviewData, WriteOffReason } from "@/shared/mocks";
import styles from "./OverviewPage.module.css";

const REASON_COLORS: Record<WriteOffReason, string> = {
  wilting: "var(--color-chart-1)",
  supplierDefect: "var(--color-chart-2)",
  damage: "var(--color-chart-3)",
  misSort: "var(--color-chart-4)",
};

export const WriteOffsBySupplier = ({ data }: { data: OverviewData["writeOffsBySupplier"] }) => {
  const segments: StackSegment<WriteOffReason>[] = data.reasons.map((reason) => ({
    id: reason.id,
    label: reason.label,
    color: REASON_COLORS[reason.id],
  }));

  return (
    <Card
      title="Write-offs by supplier"
      subtitle={`Cost of written-off stems, ₴ · ${data.period} · split by reason`}
      to="/inventory/suppliers"
    >
      <Legend className={styles.chartLegend} items={segments} />
      <StackedBarChart
        segments={segments}
        rows={data.rows.map((row) => ({
          id: row.id,
          label: `${row.supplier} (${row.country})`,
          values: row.byReason,
        }))}
        formatTotal={formatCompactMoney}
        formatValue={formatMoney}
      />
    </Card>
  );
};
