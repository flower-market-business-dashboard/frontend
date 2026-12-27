import { Card, DataTable, type DataTableColumn } from "@/shared/components";
import { formatDays, formatMoney } from "@/shared/lib";
import type { FadingClient } from "@/shared/mocks";
import { cOverviewPage as styles } from "@/shared/styles";
import { ArrowRightIcon, TextLink } from "@/shared/ui";

const TOP = 5;

const columns: DataTableColumn<FadingClient>[] = [
  {
    key: "client",
    header: "Client",
    render: (r) => <span className={styles.strong}>{r.client}</span>,
  },
  { key: "manager", header: "Manager", render: (r) => r.manager },
  {
    key: "lastOrder",
    header: "Last order",
    align: "right",
    render: (r) => `${formatDays(r.lastOrderDaysAgo)} ago`,
  },
  {
    key: "every",
    header: "Orders every",
    align: "right",
    render: (r) => formatDays(r.ordersEveryDays),
  },
  { key: "perMonth", header: "Per month", align: "right", render: (r) => formatMoney(r.perMonth) },
];

export const FadingClients = ({ clients }: { clients: FadingClient[] }) => {
  const top = [...clients].sort((a, b) => b.perMonth - a.perMonth).slice(0, TOP);

  return (
    <Card
      title="Fading clients"
      meta={`Top ${top.length} of ${clients.length}`}
      action={
        <TextLink to="/sales/clients" className={styles.viewAll}>
          View all <ArrowRightIcon size={13} />
        </TextLink>
      }
    >
      <DataTable columns={columns} rows={top} getRowKey={(r) => r.id} />
    </Card>
  );
};
