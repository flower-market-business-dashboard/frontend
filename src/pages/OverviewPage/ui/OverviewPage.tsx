import { InfoBanner } from "@/shared/components";
import { overviewFiltersMock, overviewMock } from "@/shared/mocks";
import { cOverviewPage as styles } from "@/shared/styles";
import { FadingClients } from "./FadingClients";
import { GrossProfitByWeek } from "./GrossProfitByWeek";
import { OverdueClients } from "./OverdueClients";
import { OverviewFilters } from "./OverviewFilters";
import { OverviewKpis } from "./OverviewKpis";
import { WriteOffsBySupplier } from "./WriteOffsBySupplier";

/** Director · Dashboard — "Are we making money, and where are we losing it?" */
export const OverviewPage = () => {
  const data = overviewMock;

  return (
    <div className={styles.page}>
      <header>
        <h1 className={styles.title}>Dashboard</h1>
      </header>

      <InfoBanner title={data.banner.title}>{data.banner.text}</InfoBanner>

      <OverviewFilters filters={overviewFiltersMock} />

      <OverviewKpis data={data} />

      <div className={styles.row}>
        <GrossProfitByWeek data={data.grossProfitByWeek} />
        <WriteOffsBySupplier data={data.writeOffsBySupplier} />
      </div>

      <div className={styles.row}>
        <FadingClients clients={data.fadingClients} />
        <OverdueClients clients={data.overdueClients} />
      </div>
    </div>
  );
};
