/**
 * All styles of the app. Components import from here only:
 *   import { cCard as styles } from "@/shared/styles";
 *
 * Order matters: a later file wins over an earlier one, so keep the layers
 * from basic (UI kit) to specific (pages).
 */
import "./global.css";

// UI kit
export { default as cAlert } from "./c-alert.module.css";
export { default as cAuthHeading } from "./c-auth-heading.module.css";
export { default as cBrandTitle } from "./c-brand-title.module.css";
export { default as cButton } from "./c-button.module.css";
export { default as cDivider } from "./c-divider.module.css";
export { default as cPasswordField } from "./c-password-field.module.css";
export { default as cPinCode } from "./c-pin-code.module.css";
export { default as cSpinner } from "./c-spinner.module.css";
export { default as cTextField } from "./c-text-field.module.css";
export { default as cTextLink } from "./c-text-link.module.css";

// Shared components
export { default as cCard } from "./c-card.module.css";
export { default as cDataTable } from "./c-data-table.module.css";
export { default as cDelta } from "./c-delta.module.css";
export { default as cFilterSelect } from "./c-filter-select.module.css";
export { default as cInfoBanner } from "./c-info-banner.module.css";
export { default as cKpiCard } from "./c-kpi-card.module.css";
export { default as cLegend } from "./c-legend.module.css";
export { default as cLineChart } from "./c-line-chart.module.css";
export { default as cMoneyValue } from "./c-money-value.module.css";
export { default as cStackedBarChart } from "./c-stacked-bar-chart.module.css";
export { default as cStatList } from "./c-stat-list.module.css";

// Entities
export { default as cEmployeeHeader } from "./c-employee-header.module.css";
export { default as cEmployeeOption } from "./c-employee-option.module.css";

// Features
export { default as cAuthForm } from "./c-auth-form.module.css";
export { default as cLogoutButton } from "./c-logout-button.module.css";
export { default as cResetForms } from "./c-reset-forms.module.css";
export { default as cPinVerification } from "./c-pin-verification.module.css";

// Widgets
export { default as cAuthLayout } from "./c-auth-layout.module.css";
export { default as cDashboardLayout } from "./c-dashboard-layout.module.css";
export { default as cSidebar } from "./c-sidebar.module.css";

// Pages
export { default as cLoginPage } from "./c-login-page.module.css";
export { default as cMainPage } from "./c-main-page.module.css";
export { default as cGrossProfitHero } from "./c-gross-profit-hero.module.css";
export { default as cOverviewPage } from "./c-overview-page.module.css";
export { default as cPinCodePage } from "./c-pin-code-page.module.css";
export { default as cResetPasswordPage } from "./c-reset-password-page.module.css";
export { default as cSelectRolePage } from "./c-select-role-page.module.css";
