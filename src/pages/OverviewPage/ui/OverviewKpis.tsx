import { Delta, KpiCard, StatList } from "@/shared/components";
import { formatMoney, formatNumber, formatPercent } from "@/shared/lib";
import type { OverviewData } from "@/shared/mocks";
import styles from "./OverviewPage.module.css";

export const OverviewKpis = ({ data }: { data: OverviewData }) => {
  const { grossProfit, writeOffs, stockAtRisk, revenueAtRisk, overdue, compareLabel } = data;

  return (
    <div className={styles.kpis}>
      <KpiCard
        className={styles.hero}
        size="lg"
        title="Gross profit"
        subtitle="After write-offs"
        to="/finance/pnl"
        value={formatMoney(grossProfit.value)}
        delta={
          <Delta value={grossProfit.deltaPct}>
            vs {compareLabel} ({formatMoney(grossProfit.previous)})
          </Delta>
        }
        footer={
          <StatList
            items={[
              { label: "Revenue", value: formatMoney(grossProfit.revenue) },
              { label: "Margin", value: formatPercent(grossProfit.marginPct) },
              {
                label: "Before write-offs",
                value: formatPercent(grossProfit.marginBeforeWriteOffsPct),
              },
            ]}
          />
        }
      />

      <KpiCard
        title="Write-offs"
        to="/inventory/write-offs"
        value={formatMoney(writeOffs.value)}
        delta={
          <Delta value={writeOffs.deltaPct} positiveIsGood={false}>
            vs {compareLabel}
          </Delta>
        }
        notes={[
          `${formatPercent(writeOffs.shareOfPurchasedPct)} of purchased stems · top reason: ${writeOffs.topReason} ${formatPercent(writeOffs.topReasonSharePct)}`,
        ]}
      />

      <KpiCard
        title="Stock at risk"
        to="/inventory/batches"
        value={formatMoney(stockAtRisk.value)}
        notes={[
          `= ${formatNumber(stockAtRisk.stems)} stems with ≤ ${stockAtRisk.maxDaysToSellBy} day to sell-by`,
          `Next: ${formatNumber(stockAtRisk.next.stems)} stems with ${stockAtRisk.next.daysFrom}–${stockAtRisk.next.daysTo} days left`,
        ]}
      />

      <KpiCard
        title="Revenue at risk"
        to="/sales/clients"
        value={`${formatMoney(revenueAtRisk.perMonth)}/mo`}
        notes={[`${revenueAtRisk.clients} fading clients`]}
      />

      <KpiCard
        title="Overdue"
        to="/finance/cash-debts"
        value={formatMoney(overdue.value)}
        notes={[`${overdue.clients} clients · longest ${overdue.longestDays} days`]}
      />
    </div>
  );
};
