import { useEffect, type ReactNode } from "react";
import { sessionModel } from "@/entities/session";
import { setUnauthorizedHandler } from "@/shared/api";

/** Restores the session from the server (GET /api/auth/me) and reacts to expired sessions. */
export const SessionBootstrap = ({ children }: { children: ReactNode }) => {
  useEffect(() => {
    setUnauthorizedHandler(() => sessionModel.signOut());
    void sessionModel.init();
  }, []);

  return children;
};
