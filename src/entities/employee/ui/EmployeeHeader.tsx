import { cEmployeeHeader as styles } from "@/shared/styles";
import { SmileIcon } from "@/shared/ui";
import type { Employee } from "../model/types";

/** Avatar + role + name + email (top of the PIN screen). */
export const EmployeeHeader = ({ employee }: { employee: Employee }) => (
  <div className={styles.header}>
    <SmileIcon size={22} />
    <p className={styles.role}>{employee.role}</p>
    <p className={styles.name}>{employee.name}</p>
    <p className={styles.email}>{employee.email}</p>
  </div>
);
