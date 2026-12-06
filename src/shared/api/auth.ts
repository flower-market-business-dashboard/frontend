import { API_BASE_URL, request } from "./http";
import type { AccountDto, MeDto } from "./types";

export const authApi = {
  login: (body: { email: string; password: string }) =>
    request<AccountDto>("/auth/login", { method: "POST", body }),

  logout: () => request<void>("/auth/logout", { method: "POST" }),

  me: () => request<MeDto>("/auth/me"),

  googleStatus: () => request<{ enabled: boolean }>("/auth/google/status"),

  /** Full-page redirect: backend -> Google -> backend callback -> /select-role (or /login?error=google). */
  googleSignInUrl: `${API_BASE_URL}/auth/google`,

  /** Always 204 (the backend does not reveal whether the email exists). */
  requestPasswordReset: (body: { email: string }) =>
    request<void>("/auth/password/forgot", { method: "POST", body }),

  resetPassword: (body: { token: string; password: string }) =>
    request<AccountDto>("/auth/password/reset", { method: "POST", body }),
};
