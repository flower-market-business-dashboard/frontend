export const ROUTES = {
  main: "/",
  login: "/login",
  resetPassword: "/reset-password",
  selectRole: "/select-role",
  pinCode: "/pin/:employeeId",
} as const;

export const buildPinCodePath = (employeeId: string) => `/pin/${encodeURIComponent(employeeId)}`;
