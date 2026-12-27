import { useEffect } from "react";
import { EmployeeOption, useEmployees } from "@/entities/employee";
import { sessionModel } from "@/entities/session";
import { LogoutButton } from "@/features/auth/logout";
import { buildPinCodePath } from "@/shared/config";
import { cSelectRolePage as styles } from "@/shared/styles";
import { AuthTitle, BrandTitle, Spinner } from "@/shared/ui";
import { AuthLayout } from "@/widgets/AuthLayout";

export const SelectRolePage = () => {
  const employees = useEmployees();

  // Coming back to the role picker locks the current employee profile (client + server).
  useEffect(() => {
    void sessionModel.lockEmployee();
  }, []);

  return (
    <AuthLayout topRight={<LogoutButton />}>
      <div className={styles.stack}>
        <BrandTitle />
        <div>
          <AuthTitle>Choose</AuthTitle>
          {employees.status === "loading" && (
            <div className={styles.state}>
              <Spinner />
            </div>
          )}
          {employees.status === "error" && (
            <p className={styles.state}>Couldn't load the team. Please refresh the page.</p>
          )}
          {employees.status === "success" && (
            <ul className={styles.list}>
              {employees.data.map((employee) => (
                <li key={employee.id}>
                  <EmployeeOption employee={employee} to={buildPinCodePath(employee.id)} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </AuthLayout>
  );
};
