import { InfoBanner } from "@/shared/components";
import { overviewFiltersMock, overviewMock } from "@/shared/mocks";
import { FadingClients } from "./FadingClients";
import { GrossProfitByWeek } from "./GrossProfitByWeek";
import { OverdueClients } from "./OverdueClients";
import { OverviewFilters } from "./OverviewFilters";
import { OverviewKpis } from "./OverviewKpis";
import { WriteOffsBySupplier } from "./WriteOffsBySupplier";
import styles from "./OverviewPage.module.css";

/** Director · Overview — "Are we making money, and where are we losing it?" */
export const OverviewPage = () => {
  const data = overviewMock;

  return (
    <div className={styles.page}>
      <header>
        <h1 className={styles.title}>Overview</h1>
        <p className={styles.subtitle}>Are we making money, and where are we losing it?</p>
      </header>

      <OverviewFilters filters={overviewFiltersMock} />

      <InfoBanner title={data.banner.title}>{data.banner.text}</InfoBanner>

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
