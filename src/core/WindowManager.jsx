import { wallpapers } from "./wallpapers";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

const WMContext = createContext(null);

function stored(key, fallback) {
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}

function store(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* storage unavailable, so the preference just won't persist */
  }
}

// Window state (open / minimised / maximised / stacking) plus a few pieces of
// "system" state that apps share: appearance, wallpaper, and what Notes,
// Finder and TextEdit are currently showing.
export function WindowManagerProvider({ children }) {
  const [wins, setWins] = useState({});
  const [focusedId, setFocusedId] = useState(null);
  const [noteSlug, setNoteSlug] = useState("about-me");
  const [finderLoc, setFinderLoc] = useState("applications");
  const [textFile, setTextFile] = useState("~/Desktop/read-me.txt");
  const [appearance, setAppearanceState] = useState(() => stored("appearance", "dark"));
  const [wallpaper, setWallpaperState] = useState(() => stored("wallpaper", wallpapers[0].id));
  const [systemDark, setSystemDark] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches
  );
  const zRef = useRef(10);
  // "boot" | "on" | "sleep" | "lock" | "off"
  const [power, setPower] = useState(() => {
    try {
      return sessionStorage.getItem("booted") ? "on" : "boot";
    } catch {
      return "on";
    }
  });
  const [dialog, setDialog] = useState(null); // "about" | "forcequit" | null
  const [spotlight, setSpotlight] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const on = (e) => setSystemDark(e.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const setAppearance = useCallback((v) => {
    setAppearanceState(v);
    store("appearance", v);
  }, []);
  const setWallpaper = useCallback((v) => {
    setWallpaperState(v);
    store("wallpaper", v);
  }, []);

  const theme = appearance === "auto" ? (systemDark ? "dark" : "light") : appearance;

  const topMostExcept = (state, exceptId) =>
    Object.entries(state)
      .filter(([id, w]) => id !== exceptId && w.open && !w.minimized)
      .sort((a, b) => b[1].z - a[1].z)[0]?.[0] ?? null;

  const open = useCallback((id) => {
    zRef.current += 1;
    const z = zRef.current;
    setWins((s) => ({ ...s, [id]: { maximized: false, ...s[id], open: true, minimized: false, z, seen: true } }));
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
    () => ({
      wins,
      focusedId,
      open,
      focus,
      close,
      minimize,
      toggleMax,
      noteSlug,
      setNoteSlug,
      finderLoc,
      setFinderLoc,
      textFile,
      setTextFile,
      appearance,
      setAppearance,
      theme,
      wallpaper,
      setWallpaper,
      power,
      setPower,
      dialog,
      setDialog,
      spotlight,
      setSpotlight,
    }),
    [wins, focusedId, open, focus, close, minimize, toggleMax, noteSlug, finderLoc, textFile, appearance, setAppearance, theme, wallpaper, setWallpaper, power, dialog, spotlight]
  );

  return <WMContext.Provider value={value}>{children}</WMContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useWM() {
  return useContext(WMContext);
}
