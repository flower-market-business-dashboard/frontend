import { Delta, KpiCard } from "@/shared/components";
import { formatNumber, formatPercent } from "@/shared/lib";
import type { OverviewData } from "@/shared/mocks";
import { cOverviewPage as styles } from "@/shared/styles";
import { GrossProfitHero } from "./GrossProfitHero";

export const OverviewKpis = ({ data }: { data: OverviewData }) => {
  const { grossProfit, writeOffs, stockAtRisk, revenueAtRisk, overdue, compareLabel } = data;

  return (
    <div className={styles.kpis}>
      <div className={styles.hero}>
        <GrossProfitHero
          data={grossProfit}
          currentLabel={data.grossProfitByWeek.current.label}
          compareLabel={compareLabel}
        />
      </div>

      <KpiCard
        title="Write-offs"
        to="/inventory/write-offs"
        value={writeOffs.value}
        suffix={<Delta variant="arrow" value={writeOffs.deltaPct} positiveIsGood={false} />}
        delta={
          <Delta value={writeOffs.deltaPct} positiveIsGood={false}>
            vs {compareLabel}
          </Delta>
        }
        note={
          <>
            <strong>{formatPercent(writeOffs.shareOfPurchasedPct)}</strong> of purchased stems
          </>
        }
      />

      <KpiCard
        title="Stock at risk"
        to="/inventory/batches"
        value={stockAtRisk.value}
        note={
          <>
            = <strong>{formatNumber(stockAtRisk.stems)} stems</strong> with ≤{" "}
            {stockAtRisk.maxDaysToSellBy} day to sell-by
          </>
        }
      />

      <KpiCard
        title="Overdue"
        to="/finance/cash-debts"
        value={overdue.value}
        suffix={`= ${overdue.clients} clients`}
      />

      <KpiCard
        title="Revenue at risk"
        to="/sales/clients"
        value={revenueAtRisk.perMonth}
        suffix="/ month"
      />
    </div>
  );
};
