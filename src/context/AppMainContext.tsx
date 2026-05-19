import { createContext, useContext, type RefObject } from "react";

/** Ref to the app shell `<main>` (outlet host) — used for scoped CSS variables like accent. */
export const AppMainRefContext = createContext<RefObject<HTMLElement | null> | null>(
  null
);

export function useAppMainRef(): RefObject<HTMLElement | null> | null {
  return useContext(AppMainRefContext);
}
