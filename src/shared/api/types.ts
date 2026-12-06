/** Mirrors backend responses (backend: modules/auth and modules/employee entities). */
export interface AccountDto {
  email: string;
}

export interface EmployeeDto {
  id: string;
  /** Display label: "Director", "Sales Manager", ... */
  role: string;
  name: string;
  email: string;
  /** Highest access level (Director). Blocked owners contact Support, others — the director. */
  isOwner: boolean;
}

export interface EmployeeDetailsDto extends EmployeeDto {
  blocked: boolean;
}

export interface MeDto extends AccountDto {
  activeEmployee: EmployeeDetailsDto | null;
}

export type VerifyPinResult =
  | { status: "success" }
  | { status: "invalid"; attemptsLeft: number }
  | { status: "blocked" };

/** Keep in sync with backend/src/common/exceptions/app.exception.ts */
export type ApiErrorCode =
  | "ACCOUNT_NOT_FOUND"
  | "INVALID_PASSWORD"
  | "RESET_TOKEN_INVALID"
  | "EMPLOYEE_NOT_FOUND"
  | "EMPLOYEE_NOT_SELECTED"
  | "UNAUTHORIZED"
  | "GOOGLE_NOT_CONFIGURED"
  | "VALIDATION_ERROR"
  | "TOO_MANY_REQUESTS"
  | "INTERNAL_ERROR"
  | "NETWORK_ERROR";
