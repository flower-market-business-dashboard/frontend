import { Card, Legend, StackedBarChart, type StackSegment } from "@/shared/components";
import { formatCompactMoney, formatMoney } from "@/shared/lib";
import type { OverviewData, WriteOffReason } from "@/shared/mocks";
import { cOverviewPage as styles } from "@/shared/styles";

const REASON_COLORS: Record<WriteOffReason, string> = {
  wilting: "var(--color-reason-wilting)",
  supplierDefect: "var(--color-reason-supplier)",
  damage: "var(--color-reason-damage)",
  misSort: "var(--color-reason-missort)",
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
    >
      <Legend className={styles.chartLegend} items={segments} />
      <StackedBarChart
        segments={segments}
        rows={data.rows.map((row) => ({
          id: row.id,
          label: `${row.supplier} / ${row.country}`,
          values: row.byReason,
        }))}
        formatTotal={formatCompactMoney}
        formatValue={formatMoney}
      />
    </Card>
  );
};
