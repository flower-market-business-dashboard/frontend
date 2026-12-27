import { Card, Legend, LineChart } from "@/shared/components";
import { formatCompactMoney } from "@/shared/lib";
import type { OverviewData } from "@/shared/mocks";

const CURRENT_COLOR = "var(--color-chart-current)";
const COMPARE_COLOR = "var(--color-chart-compare)";

export const GrossProfitByWeek = ({ data }: { data: OverviewData["grossProfitByWeek"] }) => {
  const { labels, current, previous } = data;

  return (
    <Card
      title="Gross profit by week"
      subtitle="After write-offs, ₴"
      action={
        <Legend
          marker="line"
          items={[
            { label: current.label, color: CURRENT_COLOR },
            { label: previous.label, color: COMPARE_COLOR },
          ]}
        />
      }
    >
      <LineChart
        ariaLabel={`Gross profit by week, ${current.label} vs ${previous.label}`}
        labels={labels}
        series={{ id: "current", ...current, color: CURRENT_COLOR }}
        compare={{ id: "previous", ...previous, color: COMPARE_COLOR }}
        yStep={100_000}
        formatTick={(v) => (v ? `${v / 1000}K` : "0")}
        formatValue={formatCompactMoney}
      />
    </Card>
  );
};
