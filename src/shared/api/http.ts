import { ApiError } from "./errors";
import type { ApiErrorCode } from "./types";

/** Same-origin: Vite proxies /api -> NestJS in dev, so httpOnly cookies just work. */
export const API_BASE_URL = "/api";

/** Requests that must never trigger the silent refresh (they ARE the auth flow). */
const NO_REFRESH = ["/auth/login", "/auth/refresh", "/auth/logout"];

let refreshing: Promise<boolean> | null = null;
let onUnauthorized: () => void = () => {};

/** App layer registers what to do when the session is gone for good (e.g. sign out locally). */
export const setUnauthorizedHandler = (handler: () => void) => {
  onUnauthorized = handler;
};

const refreshSession = () =>
  (refreshing ??= fetch(`${API_BASE_URL}/auth/refresh`, { method: "POST", credentials: "include" })
    .then((res) => res.ok)
    .catch(() => false)
    .finally(() => {
      refreshing = null;
    }));

interface RequestOptions {
  method?: "GET" | "POST" | "PATCH" | "PUT" | "DELETE";
  body?: unknown;
}

export async function request<T>(
  path: string,
  options: RequestOptions = {},
  retry = true,
): Promise<T> {
  const { method = "GET", body } = options;

  let res: Response;
  try {
    res = await fetch(`${API_BASE_URL}${path}`, {
      method,
      credentials: "include",
      headers: body === undefined ? undefined : { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError("NETWORK_ERROR", "Can't reach the server. Check your connection", 0);
  }

  // Access token expired -> refresh once and replay the request.
  if (res.status === 401 && retry && !NO_REFRESH.includes(path)) {
    if (await refreshSession()) return request<T>(path, options, false);
    onUnauthorized();
  }

  if (!res.ok) {
    const data = (await res.json().catch(() => null)) as {
      code?: ApiErrorCode;
      message?: string;
    } | null;
    throw new ApiError(data?.code ?? "INTERNAL_ERROR", data?.message ?? res.statusText, res.status);
  }

  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}
