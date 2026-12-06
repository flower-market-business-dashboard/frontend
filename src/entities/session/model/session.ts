import { authApi, employeesApi } from "@/shared/api";
import { createStore, useStore } from "@/shared/lib";

/** The server (httpOnly cookies) is the source of truth; this is a client-side mirror. */
export interface SessionState {
  status: "unknown" | "guest" | "authenticated";
  email: string | null;
  /** Employee unlocked by PIN in this session. Required for the main app. */
  activeEmployeeId: string | null;
}

const guest: SessionState = { status: "guest", email: null, activeEmployeeId: null };

const sessionStore = createStore<SessionState>({
  status: "unknown",
  email: null,
  activeEmployeeId: null,
});

export const sessionModel = {
  /** Called once on app start: who am I? */
  init: async () => {
    try {
      const me = await authApi.me();
      sessionStore.setState({
        status: "authenticated",
        email: me.email,
        activeEmployeeId: me.activeEmployee?.id ?? null,
      });
    } catch {
      sessionStore.setState(guest);
    }
  },

  signIn: ({ email }: { email: string }) =>
    sessionStore.setState({ status: "authenticated", email, activeEmployeeId: null }),

  /** Local only — call authApi.logout() first to drop the server session. */
  signOut: () => sessionStore.setState(guest),

  /** The server already activated the employee during PIN verification. */
  activateEmployee: (employeeId: string) =>
    sessionStore.setState((s) => ({ ...s, activeEmployeeId: employeeId })),

  /** Back to the role picker: lock on the server too. */
  lockEmployee: async () => {
    sessionStore.setState((s) => ({ ...s, activeEmployeeId: null }));
    await employeesApi.lock().catch(() => undefined);
  },

  getState: sessionStore.getState,
};

export const useSession = <S>(selector: (state: SessionState) => S) =>
  useStore(sessionStore, selector);

export const useSessionStatus = () => useSession((s) => s.status);
export const useIsAuthenticated = () => useSession((s) => s.status === "authenticated");
export const useActiveEmployeeId = () => useSession((s) => s.activeEmployeeId);
