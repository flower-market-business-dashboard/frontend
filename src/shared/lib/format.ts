const NBSP = " ";

/** 1018000 -> "1 018 000" */
export const formatNumber = (value: number) =>
  Math.round(value).toLocaleString("en-US").replace(/,/g, NBSP);

/** 1018000 -> "1 018 000 ₴" */
export const formatMoney = (value: number, currency = "₴") =>
  `${formatNumber(value)}${NBSP}${currency}`;

/** 118000 -> "118K ₴" */
export const formatCompactMoney = (value: number, currency = "₴") => {
  const abs = Math.abs(value);
  if (abs >= 1_000_000) return `${+(value / 1_000_000).toFixed(1)}M${NBSP}${currency}`;
  if (abs >= 1_000) return `${Math.round(value / 1_000)}K${NBSP}${currency}`;
  return formatMoney(value, currency);
};

/** 18.1 -> "18.1%", 45 -> "45%" */
export const formatPercent = (value: number) =>
  `${value.toLocaleString("en-US", { maximumFractionDigits: 1 })}%`;

/** 1 -> "1 day", 23 -> "23 days" */
export const formatDays = (value: number) => `${value} ${value === 1 ? "day" : "days"}`;
