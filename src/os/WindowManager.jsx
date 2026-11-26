import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";

const WMContext = createContext(null);

// Tracks which windows are open, minimised or maximised, and their stacking
// order. `focusedId` is the top-most visible window.
export function WindowManagerProvider({ children }) {
  const [wins, setWins] = useState({});
  const [focusedId, setFocusedId] = useState(null);
  const [noteSlug, setNoteSlug] = useState("about-me");
  const zRef = useRef(10);

  const topMostExcept = (state, exceptId) =>
    Object.entries(state)
      .filter(([id, w]) => id !== exceptId && w.open && !w.minimized)
      .sort((a, b) => b[1].z - a[1].z)[0]?.[0] ?? null;

  const open = useCallback((id) => {
    zRef.current += 1;
    const z = zRef.current;
    setWins((s) => ({ ...s, [id]: { maximized: false, ...s[id], open: true, minimized: false, z } }));
    setFocusedId(id);
  }, []);

  const focus = useCallback((id) => {
    setWins((s) => {
      if (!s[id] || s[id].z === zRef.current) return s;
      zRef.current += 1;
      return { ...s, [id]: { ...s[id], z: zRef.current } };
    });
    setFocusedId(id);
  }, []);

  const close = useCallback((id) => {
    setWins((s) => {
      const next = { ...s, [id]: { ...s[id], open: false, maximized: false } };
      setFocusedId(topMostExcept(next, id));
      return next;
    });
  }, []);

  const minimize = useCallback((id) => {
    setWins((s) => {
      const next = { ...s, [id]: { ...s[id], minimized: true } };
      setFocusedId(topMostExcept(next, id));
      return next;
    });
  }, []);

  const toggleMax = useCallback((id) => {
    setWins((s) => ({ ...s, [id]: { ...s[id], maximized: !s[id]?.maximized } }));
  }, []);

  const value = useMemo(
    () => ({ wins, focusedId, open, focus, close, minimize, toggleMax, noteSlug, setNoteSlug }),
    [wins, focusedId, open, focus, close, minimize, toggleMax, noteSlug]
  );

  return <WMContext.Provider value={value}>{children}</WMContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useWM() {
  return useContext(WMContext);
}
