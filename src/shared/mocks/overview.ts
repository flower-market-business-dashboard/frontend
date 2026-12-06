/**
 * Mock data for the Director · Overview dashboard.
 * Shapes mirror what the backend is expected to return; swap for API calls later.
 */

export interface FilterOption {
  value: string;
  label: string;
}

export type OverviewFilterId = "period" | "clientType" | "route" | "manager" | "compare";

export interface OverviewFilterDef {
  id: OverviewFilterId;
  /** Shown before the value: "Client type: All". Omitted for the period picker. */
  label?: string;
  options: FilterOption[];
  defaultValue: string;
}

export type WriteOffReason = "wilting" | "supplierDefect" | "damage" | "misSort";

export interface WeeklySeries {
  label: string;
  values: number[];
}

export interface SupplierWriteOffs {
  id: string;
  supplier: string;
  country: string;
  byReason: Record<WriteOffReason, number>;
}

export interface FadingClient {
  id: string;
  client: string;
  manager: string;
  lastOrderDaysAgo: number;
  ordersEveryDays: number;
  perMonth: number;
}

export interface OverdueClient {
  id: string;
  client: string;
  manager: string;
  amount: number;
  overdueDays: number;
}

export interface OverviewData {
  compareLabel: string;
  banner: { title: string; text: string };
  grossProfit: {
    value: number;
    previous: number;
    deltaPct: number;
    revenue: number;
    marginPct: number;
    marginBeforeWriteOffsPct: number;
  };
  writeOffs: {
    value: number;
    deltaPct: number;
    shareOfPurchasedPct: number;
    topReason: string;
    topReasonSharePct: number;
  };
  stockAtRisk: {
    value: number;
    stems: number;
    maxDaysToSellBy: number;
    next: { stems: number; daysFrom: number; daysTo: number };
  };
  revenueAtRisk: { perMonth: number; clients: number };
  overdue: { value: number; clients: number; longestDays: number };
  grossProfitByWeek: {
    labels: string[];
    current: WeeklySeries;
    previous: WeeklySeries;
    marker: { index: number; label: string };
  };
  writeOffsBySupplier: {
    period: string;
    reasons: { id: WriteOffReason; label: string }[];
    rows: SupplierWriteOffs[];
  };
  fadingClients: FadingClient[];
  overdueClients: OverdueClient[];
}

export const overviewFiltersMock: OverviewFilterDef[] = [
  {
    id: "period",
    defaultValue: "2026-02",
    options: [
      { value: "2026-03", label: "Mar 1 – 31, 2026" },
      { value: "2026-02", label: "Feb 1 – 28, 2026" },
      { value: "2026-01", label: "Jan 1 – 31, 2026" },
      { value: "2025-12", label: "Dec 1 – 31, 2025" },
    ],
  },
  {
    id: "clientType",
    label: "Client type",
    defaultValue: "all",
    options: [
      { value: "all", label: "All" },
      { value: "shops", label: "Flower shops" },
      { value: "events", label: "Event agencies" },
      { value: "horeca", label: "HoReCa" },
    ],
  },
  {
    id: "route",
    label: "Route",
    defaultValue: "all",
    options: [
      { value: "all", label: "All" },
      { value: "center", label: "Center" },
      { value: "left-bank", label: "Left bank" },
      { value: "obolon", label: "Obolon" },
      { value: "suburbs", label: "Suburbs" },
    ],
  },
  {
    id: "manager",
    label: "Manager",
    defaultValue: "all",
    options: [
      { value: "all", label: "All" },
      { value: "olena", label: "Olena K." },
      { value: "andrii", label: "Andrii M." },
      { value: "iryna", label: "Iryna S." },
      { value: "taras", label: "Taras P." },
    ],
  },
  {
    id: "compare",
    label: "Compare",
    defaultValue: "last-year",
    options: [
      { value: "last-year", label: "Last year" },
      { value: "prev-period", label: "Previous period" },
    ],
  },
];

export const overviewMock: OverviewData = {
  compareLabel: "Feb 2025",
  banner: {
    title: "8 March in 8 days",
    text: "Pre-orders: 46 800 stems — 112% of last year",
  },
  grossProfit: {
    value: 1_018_000,
    previous: 947_000,
    deltaPct: 7.5,
    revenue: 5_620_000,
    marginPct: 18.1,
    marginBeforeWriteOffsPct: 24.1,
  },
  writeOffs: {
    value: 336_000,
    deltaPct: 45,
    shareOfPurchasedPct: 6.8,
    topReason: "wilting",
    topReasonSharePct: 58,
  },
  stockAtRisk: {
    value: 76_000,
    stems: 2_100,
    maxDaysToSellBy: 1,
    next: { stems: 5_800, daysFrom: 2, daysTo: 3 },
  },
  revenueAtRisk: { perMonth: 384_000, clients: 7 },
  overdue: { value: 212_400, clients: 5, longestDays: 23 },
  grossProfitByWeek: {
    labels: ["Feb 1–8", "Feb 9–15", "Feb 16–22", "Feb 23–28"],
    current: { label: "Feb 2026", values: [175_000, 498_000, 95_000, 252_000] },
    previous: { label: "Feb 2025", values: [170_000, 455_000, 125_000, 198_000] },
    marker: { index: 1, label: "Feb 14" },
  },
  writeOffsBySupplier: {
    period: "Feb 2026",
    reasons: [
      { id: "wilting", label: "Wilting" },
      { id: "supplierDefect", label: "Supplier defect" },
      { id: "damage", label: "Damage" },
      { id: "misSort", label: "Mis-sort" },
    ],
    rows: [
      {
        id: "naivasha",
        supplier: "Naivasha Stems",
        country: "KE",
        byReason: { wilting: 44_000, supplierDefect: 62_000, damage: 8_000, misSort: 4_000 },
      },
      {
        id: "quito",
        supplier: "Quito Altura",
        country: "EC",
        byReason: { wilting: 62_000, supplierDefect: 6_000, damage: 4_000, misSort: 2_000 },
      },
      {
        id: "holland",
        supplier: "Holland Hub",
        country: "NL",
        byReason: { wilting: 46_000, supplierDefect: 9_000, damage: 4_000, misSort: 2_000 },
      },
      {
        id: "nyeri",
        supplier: "Nyeri Petals",
        country: "KE",
        byReason: { wilting: 33_000, supplierDefect: 3_000, damage: 4_000, misSort: 2_000 },
      },
      {
        id: "dnipro",
        supplier: "Dnipro Greenhouse",
        country: "UA",
        byReason: { wilting: 20_000, supplierDefect: 2_000, damage: 3_000, misSort: 2_000 },
      },
      {
        id: "colombia",
        supplier: "Colombia Verde",
        country: "CO",
        byReason: { wilting: 6_000, supplierDefect: 2_000, damage: 4_000, misSort: 2_000 },
      },
    ],
  },
  fadingClients: [
    {
      id: "c1",
      client: "Studio Lavanda",
      manager: "Olena K.",
      lastOrderDaysAgo: 12,
      ordersEveryDays: 3,
      perMonth: 92_000,
    },
    {
      id: "c2",
      client: "Kvity na Podoli",
      manager: "Andrii M.",
      lastOrderDaysAgo: 9,
      ordersEveryDays: 4,
      perMonth: 71_500,
    },
    {
      id: "c3",
      client: "Rosa Market",
      manager: "Iryna S.",
      lastOrderDaysAgo: 16,
      ordersEveryDays: 7,
      perMonth: 64_000,
    },
    {
      id: "c4",
      client: "Bukety Obolon",
      manager: "Olena K.",
      lastOrderDaysAgo: 8,
      ordersEveryDays: 3,
      perMonth: 52_800,
    },
    {
      id: "c5",
      client: "Tsvit Studio",
      manager: "Taras P.",
      lastOrderDaysAgo: 21,
      ordersEveryDays: 10,
      perMonth: 38_200,
    },
    {
      id: "c6",
      client: "Peony Lab",
      manager: "Iryna S.",
      lastOrderDaysAgo: 18,
      ordersEveryDays: 7,
      perMonth: 36_500,
    },
    {
      id: "c7",
      client: "Flora Hub",
      manager: "Andrii M.",
      lastOrderDaysAgo: 14,
      ordersEveryDays: 6,
      perMonth: 29_000,
    },
  ],
  overdueClients: [
    { id: "d1", client: "Event Flora", manager: "Andrii M.", amount: 68_400, overdueDays: 23 },
    { id: "d2", client: "Kvity na Podoli", manager: "Andrii M.", amount: 47_900, overdueDays: 11 },
    { id: "d3", client: "Cafe Verbena", manager: "Taras P.", amount: 39_600, overdueDays: 6 },
    { id: "d4", client: "Bukety Obolon", manager: "Olena K.", amount: 31_200, overdueDays: 4 },
    {
      id: "d5",
      client: "Garden Center Pivden",
      manager: "Iryna S.",
      amount: 25_300,
      overdueDays: 2,
    },
  ],
};
