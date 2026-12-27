import type { ComponentType } from "react";
import { ROUTES } from "@/shared/config";
import {
  ChartLineIcon,
  CoinsIcon,
  LayersIcon,
  SalesIcon,
  SettingsIcon,
  TeamIcon,
  TulipIcon,
} from "@/shared/ui";

export interface NavLeaf {
  label: string;
  to: string;
}

export interface NavItem {
  label: string;
  icon: ComponentType<{ size?: number; className?: string }>;
  /** Leaf item. */
  to?: string;
  /** Collapsible group. */
  children?: NavLeaf[];
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

/** Sidebar structure. Paths other than Dashboard are placeholders until their pages exist. */
export const NAVIGATION: NavSection[] = [
  {
    title: "Analytics",
    items: [
      { label: "Dashboard", icon: ChartLineIcon, to: ROUTES.main },
      {
        label: "Sales",
        icon: SalesIcon,
        children: [
          { label: "Products", to: "/sales/products" },
          { label: "Clients", to: "/sales/clients" },
          { label: "Routes", to: "/sales/routes" },
          { label: "Pre-orders", to: "/sales/pre-orders" },
        ],
      },
      {
        label: "Inventory",
        icon: TulipIcon,
        children: [
          { label: "On hand", to: "/inventory/on-hand" },
          { label: "Batches & age", to: "/inventory/batches" },
          { label: "Arrivals", to: "/inventory/arrivals" },
          { label: "Write-offs", to: "/inventory/write-offs" },
          { label: "Suppliers", to: "/inventory/suppliers" },
        ],
      },
      {
        label: "Finance",
        icon: CoinsIcon,
        children: [
          { label: "P&L", to: "/finance/pnl" },
          { label: "Expenses", to: "/finance/expenses" },
          { label: "Cash & debts", to: "/finance/cash-debts" },
        ],
      },
    ],
  },
  {
    title: "Organization",
    items: [
      {
        label: "Staff",
        icon: TeamIcon,
        children: [
          { label: "Performance", to: "/staff/performance" },
          { label: "Administration", to: "/staff/administration" },
        ],
      },
      {
        label: "Reports",
        icon: LayersIcon,
        children: [
          { label: "Monthly P&L", to: "/reports/monthly-pnl" },
          { label: "Write-off acts", to: "/reports/write-off-acts" },
          { label: "Exports", to: "/reports/exports" },
          { label: "Scheduled", to: "/reports/scheduled" },
        ],
      },
      {
        label: "Settings",
        icon: SettingsIcon,
        children: [
          { label: "Account", to: "/settings/account" },
          { label: "Integrations", to: "/settings/integrations" },
          { label: "Notifications", to: "/settings/notifications" },
          { label: "Preferences", to: "/settings/preferences" },
        ],
      },
    ],
  },
];
