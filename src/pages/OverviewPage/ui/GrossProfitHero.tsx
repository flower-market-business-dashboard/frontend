import type { CSSProperties } from "react";
import { Card, Delta, MoneyValue, StatList } from "@/shared/components";
import { formatMoney, formatPercent } from "@/shared/lib";
import type { OverviewData } from "@/shared/mocks";
import { cGrossProfitHero as styles } from "@/shared/styles";

interface GrossProfitHeroProps {
  data: OverviewData["grossProfit"];
  currentLabel: string;
  compareLabel: string;
}

const signed = (pct: number) => `${pct >= 0 ? "+" : "−"}${formatPercent(Math.abs(pct))}`;

/** Main KPI: gross profit with its breakdown and a two-bar comparison. */
export const GrossProfitHero = ({ data, currentLabel, compareLabel }: GrossProfitHeroProps) => {
  const max = Math.max(data.value, data.previous, 1);
  const shareOf = (value: number) => ({ "--share": Math.max(0, value) / max }) as CSSProperties;

  return (
    <Card
      variant="compact"
      title="Gross profit after write-offs"
      to="/finance/pnl"
      className={styles.hero}
    >
      <MoneyValue
        className={styles.value}
        size="lg"
        value={data.value}
        suffix={<Delta variant="arrow" value={data.deltaPct} />}
      />

      <div className={styles.details}>
        <div className={styles.stats}>
          <StatList
            items={[
              { label: "Revenue", value: formatMoney(data.revenue) },
              { label: "Margin", value: formatPercent(data.marginPct) },
              { label: "Before write-offs", value: formatPercent(data.marginBeforeWriteOffsPct) },
            ]}
          />
        </div>

        <div className={styles.bars}>
          <div className={styles.column} title={`${compareLabel}: ${formatMoney(data.previous)}`}>
            <span className={styles.barLabel}>{compareLabel}</span>
            <span className={styles.barCompare} style={shareOf(data.previous)} />
          </div>
          <div className={styles.column} title={`${currentLabel}: ${formatMoney(data.value)}`}>
            <span className={styles.barLabel}>{currentLabel}</span>
            <span className={styles.barCurrent} style={shareOf(data.value)}>
              <span className={styles.barDelta}>{signed(data.deltaPct)}</span>
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
};
