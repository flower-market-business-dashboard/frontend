import { useState } from "react";
import { FilterSelect } from "@/shared/components";
import type { OverviewFilterDef, OverviewFilterId } from "@/shared/mocks";
import { cOverviewPage as styles } from "@/shared/styles";
import { LinkButton } from "@/shared/ui";

type FilterValues = Record<OverviewFilterId, string>;

const defaultsOf = (filters: OverviewFilterDef[]) =>
  Object.fromEntries(filters.map((f) => [f.id, f.defaultValue])) as FilterValues;

/** "2026-02" -> "Feb 2025" (last year) and "Jan 2026" (previous period). */
const compareOptions = (period: string) => {
  const [year, month] = period.split("-").map(Number);
  const label = (y: number, m: number) =>
    new Date(y, m - 1).toLocaleDateString("en-US", { month: "short", year: "numeric" });
  return [
    { value: "last-year", label: label(year - 1, month) },
    { value: "prev-period", label: label(year, month - 1) },
  ];
};

export const OverviewFilters = ({ filters }: { filters: OverviewFilterDef[] }) => {
  const [values, setValues] = useState(() => defaultsOf(filters));

  return (
    <div className={styles.filters}>
      {filters.map((filter) => (
        <FilterSelect
          key={filter.id}
          label={filter.label}
          value={values[filter.id]}
          options={filter.id === "compare" ? compareOptions(values.period) : filter.options}
          onChange={(value) => setValues((prev) => ({ ...prev, [filter.id]: value }))}
        />
      ))}
      <LinkButton className={styles.reset} onClick={() => setValues(defaultsOf(filters))}>
        Reset
      </LinkButton>
    </div>
  );
};
