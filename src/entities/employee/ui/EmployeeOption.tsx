import { Link } from "react-router";
import { cEmployeeOption as styles } from "@/shared/styles";
import { SmileIcon } from "@/shared/ui";
import type { Employee } from "../model/types";

interface EmployeeOptionProps {
  employee: Employee;
  to: string;
}

/** Row in the "Choose" list: "☺ Director  J.J.Morgan". */
export const EmployeeOption = ({ employee, to }: EmployeeOptionProps) => (
  <Link to={to} className={styles.option}>
    <SmileIcon />
    <span>{employee.role}</span>
    <span className={styles.name}>{employee.name}</span>
  </Link>
);
