/**
 * Dashboard auth guard. Off by default while the dashboard is built on mocks,
 * so the app opens without login. Turn on with VITE_AUTH_GUARD=true in .env.local.
 */
export const AUTH_GUARD_ENABLED = import.meta.env.VITE_AUTH_GUARD === "true";
