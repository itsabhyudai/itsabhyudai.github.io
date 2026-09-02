import { createContext, useContext } from "react";

// Holds a ref to the active Lenis instance (or null when smooth scroll is off).
export const LenisContext = createContext(null);

export function useLenisRef() {
  return useContext(LenisContext);
}
