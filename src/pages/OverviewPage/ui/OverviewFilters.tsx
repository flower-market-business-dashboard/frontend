import { useState } from "react";
import { FilterSelect } from "@/shared/components";
import type { OverviewFilterDef, OverviewFilterId } from "@/shared/mocks";
import { LinkButton } from "@/shared/ui";
import styles from "./OverviewPage.module.css";

type FilterValues = Record<OverviewFilterId, string>;

const defaultsOf = (filters: OverviewFilterDef[]) =>
  Object.fromEntries(filters.map((f) => [f.id, f.defaultValue])) as FilterValues;

export const OverviewFilters = ({ filters }: { filters: OverviewFilterDef[] }) => {
  const [values, setValues] = useState(() => defaultsOf(filters));
  const isDirty = filters.some((f) => values[f.id] !== f.defaultValue);

  return (
    <div className={styles.filters}>
      {filters.map((filter) => (
        <FilterSelect
          key={filter.id}
          label={filter.label}
          value={values[filter.id]}
          options={filter.options}
          onChange={(value) => setValues((prev) => ({ ...prev, [filter.id]: value }))}
        />
      ))}
      <LinkButton
        className={styles.reset}
        disabled={!isDirty}
        onClick={() => setValues(defaultsOf(filters))}
      >
        Reset
      </LinkButton>
    </div>
  );
};
