import { Navigate, Outlet } from "react-router";
import { useActiveEmployeeId, useSessionStatus } from "@/entities/session";
import { ROUTES } from "@/shared/config";
import { FullScreenLoader } from "@/shared/ui";

/** /login — signed-in users skip ahead. */
export const GuestOnly = () => {
  const status = useSessionStatus();
  const employeeId = useActiveEmployeeId();
  if (status === "unknown") return <FullScreenLoader />;
  if (status === "authenticated") {
    return <Navigate to={employeeId ? ROUTES.main : ROUTES.selectRole} replace />;
  }
  return <Outlet />;
};

/** Role picker & PIN — need an account session. */
export const RequireAccount = () => {
  const status = useSessionStatus();
  if (status === "unknown") return <FullScreenLoader />;
  return status === "authenticated" ? <Outlet /> : <Navigate to={ROUTES.login} replace />;
};

/** Main app — needs an account session AND an employee unlocked by PIN. */
export const RequireEmployee = () => {
  const status = useSessionStatus();
  const employeeId = useActiveEmployeeId();
  if (status === "unknown") return <FullScreenLoader />;
  if (status !== "authenticated") return <Navigate to={ROUTES.login} replace />;
  if (!employeeId) return <Navigate to={ROUTES.selectRole} replace />;
  return <Outlet />;
};
