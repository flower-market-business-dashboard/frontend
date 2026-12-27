import { useCallback, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { EmployeeHeader, useEmployee } from "@/entities/employee";
import { sessionModel } from "@/entities/session";
import { PinVerification } from "@/features/auth/verify-pin";
import { ROUTES } from "@/shared/config";
import { cPinCodePage as styles } from "@/shared/styles";
import { ArrowLeftIcon, FullScreenLoader, Spinner, TextLink } from "@/shared/ui";
import { AuthLayout } from "@/widgets/AuthLayout";

/** Short pause with the loader (design screen 5) while the workspace "loads". */
const ENTER_DELAY_MS = 700;

export const PinCodePage = () => {
  const { employeeId = "" } = useParams();
  const navigate = useNavigate();
  const employee = useEmployee(employeeId);
  const [entering, setEntering] = useState(false);

  const handleSuccess = useCallback(() => {
    setEntering(true);
    sessionModel.activateEmployee(employeeId);
    setTimeout(() => navigate(ROUTES.main, { replace: true }), ENTER_DELAY_MS);
  }, [employeeId, navigate]);

  if (entering) return <FullScreenLoader />;

  return (
    <AuthLayout>
      <div className={styles.wrapper}>
        <Link to={ROUTES.selectRole} className={styles.back} aria-label="Back to role selection">
          <ArrowLeftIcon />
        </Link>

        {employee.status === "loading" && <Spinner />}

        {employee.status === "error" && (
          <p className={styles.state}>
            Employee not found.&nbsp;<TextLink to={ROUTES.selectRole}>Choose another</TextLink>
          </p>
        )}

        {employee.status === "success" && (
          <>
            <EmployeeHeader employee={employee.data} />
            <PinVerification
              key={employee.data.id}
              employeeId={employee.data.id}
              isOwner={employee.data.isOwner}
              initiallyBlocked={employee.data.blocked}
              onSuccess={handleSuccess}
            />
          </>
        )}
      </div>
    </AuthLayout>
  );
};
