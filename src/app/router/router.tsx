import { createBrowserRouter, Navigate, type RouteObject } from "react-router";
import { LoginPage } from "@/pages/LoginPage";
import { OverviewPage } from "@/pages/OverviewPage";
import { PinCodePage } from "@/pages/PinCodePage";
import { ResetPasswordPage } from "@/pages/ResetPasswordPage";
import { SelectRolePage } from "@/pages/SelectRolePage";
import { AUTH_GUARD_ENABLED, ROUTES } from "@/shared/config";
import { DashboardLayout } from "@/widgets/DashboardLayout";
import { GuestOnly, RequireAccount, RequireEmployee } from "./guards";

const dashboard: RouteObject = {
  element: <DashboardLayout />,
  children: [{ path: ROUTES.main, element: <OverviewPage /> }],
};

export const router = createBrowserRouter([
  {
    element: <GuestOnly />,
    children: [{ path: ROUTES.login, element: <LoginPage /> }],
  },
  // Public: reachable from the email link whether signed in or not
  { path: ROUTES.resetPassword, element: <ResetPasswordPage /> },
  {
    element: <RequireAccount />,
    children: [
      { path: ROUTES.selectRole, element: <SelectRolePage /> },
      { path: ROUTES.pinCode, element: <PinCodePage /> },
    ],
  },
  // Dashboard: behind login + PIN only when the guard is enabled (see shared/config/env.ts)
  AUTH_GUARD_ENABLED ? { element: <RequireEmployee />, children: [dashboard] } : dashboard,
  { path: "*", element: <Navigate to={ROUTES.main} replace /> },
]);
