import { useId } from "react";
import { cn } from "@/shared/lib";
import { ChevronDownIcon } from "@/shared/ui";
import styles from "./FilterSelect.module.css";

export interface FilterSelectOption {
  value: string;
  label: string;
}

interface FilterSelectProps {
  /** Prefix: "Client type" -> "Client type: All". */
  label?: string;
  value: string;
  options: FilterSelectOption[];
  onChange: (value: string) => void;
  className?: string;
}

/** Pill-shaped filter. A transparent native <select> keeps it accessible. */
export const FilterSelect = ({ label, value, options, onChange, className }: FilterSelectProps) => {
  const id = useId();
  const selected = options.find((o) => o.value === value) ?? options[0];

  return (
    <div className={cn(styles.filter, className)}>
      {label && (
        <label htmlFor={id} className={styles.label}>
          {label}:
        </label>
      )}
      <span className={styles.value}>{selected?.label}</span>
      <ChevronDownIcon size={14} className={styles.chevron} />
      <select
        id={id}
        className={styles.native}
        value={value}
        aria-label={label}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};
