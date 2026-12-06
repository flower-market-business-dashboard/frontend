import { Card, Legend, LineChart } from "@/shared/components";
import { formatCompactMoney } from "@/shared/lib";
import type { OverviewData } from "@/shared/mocks";

const CURRENT_COLOR = "var(--color-chart-1)";
const PREVIOUS_COLOR = "var(--color-chart-muted)";

export const GrossProfitByWeek = ({ data }: { data: OverviewData["grossProfitByWeek"] }) => {
  const { labels, current, previous, marker } = data;
  const peakIndex = current.values.indexOf(Math.max(...current.values));
  const lastIndex = current.values.length - 1;

  return (
    <Card
      title="Gross profit by week"
      subtitle="After write-offs, ₴"
      action={
        <Legend
          marker="line"
          items={[
            { label: current.label, color: CURRENT_COLOR },
            { label: previous.label, color: PREVIOUS_COLOR },
          ]}
        />
      }
    >
      <LineChart
        ariaLabel="Gross profit by week, this year vs last year"
        labels={labels}
        series={[
          { id: "current", label: current.label, values: current.values, color: CURRENT_COLOR },
          { id: "previous", label: previous.label, values: previous.values, color: PREVIOUS_COLOR },
        ]}
        yStep={100_000}
        formatTick={(v) => (v ? `${v / 1000}K` : "0")}
        formatValue={formatCompactMoney}
        annotate={[...new Set([peakIndex, lastIndex])]}
        marker={marker}
      />
    </Card>
  );
};
