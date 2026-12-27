import { Card, DataTable, type DataTableColumn } from "@/shared/components";
import { formatDays, formatMoney } from "@/shared/lib";
import type { OverdueClient } from "@/shared/mocks";
import { cOverviewPage as styles } from "@/shared/styles";
import { ArrowRightIcon, TextLink } from "@/shared/ui";

const columns: DataTableColumn<OverdueClient>[] = [
  {
    key: "client",
    header: "Client",
    render: (r) => <span className={styles.strong}>{r.client}</span>,
  },
  { key: "manager", header: "Manager", render: (r) => r.manager },
  { key: "amount", header: "Amount", align: "right", render: (r) => formatMoney(r.amount) },
  { key: "overdue", header: "Overdue", align: "right", render: (r) => formatDays(r.overdueDays) },
];

export const OverdueClients = ({ clients }: { clients: OverdueClient[] }) => {
  const sorted = [...clients].sort((a, b) => b.overdueDays - a.overdueDays);

  return (
    <Card
      title="Overdue clients"
      meta={`All ${clients.length}`}
      action={
        <TextLink to="/finance/cash-debts" className={styles.viewAll}>
          View all <ArrowRightIcon size={13} />
        </TextLink>
      }
    >
      <DataTable columns={columns} rows={sorted} getRowKey={(r) => r.id} />
    </Card>
  );
};
