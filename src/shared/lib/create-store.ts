import { useSyncExternalStore } from "react";

type Listener = () => void;

export interface Store<T> {
  getState: () => T;
  setState: (next: T | ((prev: T) => T)) => void;
  subscribe: (listener: Listener) => () => void;
}

/** Minimal external store (no extra deps). Optionally persisted to sessionStorage. */
export const createStore = <T>(initial: T, options?: { persistKey?: string }): Store<T> => {
  const key = options?.persistKey;
  let state = initial;

  if (key) {
    try {
      const raw = sessionStorage.getItem(key);
      if (raw) state = { ...initial, ...(JSON.parse(raw) as T) };
    } catch {
      /* storage unavailable — keep initial state */
    }
  }

  const listeners = new Set<Listener>();

  return {
    getState: () => state,
    setState: (next) => {
      state = typeof next === "function" ? (next as (prev: T) => T)(state) : next;
      if (key) {
        try {
          sessionStorage.setItem(key, JSON.stringify(state));
        } catch {
          /* ignore */
        }
      }
      listeners.forEach((listener) => listener());
    },
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
};

export const useStore = <T, S>(store: Store<T>, selector: (state: T) => S): S =>
  useSyncExternalStore(store.subscribe, () => selector(store.getState()));
