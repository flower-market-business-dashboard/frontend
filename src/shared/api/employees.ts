import { request } from "./http";
import type { EmployeeDetailsDto, EmployeeDto, VerifyPinResult } from "./types";

export const employeesApi = {
  getList: () => request<EmployeeDto[]>("/employees"),

  getById: (id: string) => request<EmployeeDetailsDto>(`/employees/${encodeURIComponent(id)}`),

  /** On success the employee becomes active in the current server session. */
  verifyPin: ({ employeeId, pin }: { employeeId: string; pin: string }) =>
    request<VerifyPinResult>(`/employees/${encodeURIComponent(employeeId)}/verify-pin`, {
      method: "POST",
      body: { pin },
    }),

  /** Back to the role picker (keeps the account session). */
  lock: () => request<void>("/employees/lock", { method: "POST" }),
};
