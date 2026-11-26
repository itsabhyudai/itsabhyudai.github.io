import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import { ChevronUp } from "lucide-react";
import { useWM } from "../WindowManager";
import { getApp } from "../apps";
import { getWallpaper } from "../wallpapers";
import { profile } from "../../data/site";
import IosNotes from "./IosNotes";
import IosMessages from "./IosMessages";
import "./ios.css";

// Apps on the iPhone home screen. `label` overrides the desktop name.
const HOME = [
  { id: "notes" },
  { id: "claude" },
  { id: "linkedin" },
  { id: "messages" },
  { id: "photos" },
  { id: "music" },
  { id: "finder", label: "Files" },
  { id: "terminal" },
  { id: "preview", label: "Resume" },
  { id: "mail" },
  { id: "settings", label: "Settings" },
];
const DOCK = ["messages", "claude", "notes", "mail"];

// iOS versions of a few apps; the rest reuse the desktop components.
const IOS_COMPONENTS = { notes: IosNotes, messages: IosMessages };

const timeFmt = new Intl.DateTimeFormat("en-GB", { hour: "numeric", minute: "2-digit", hour12: false });
const lockDate = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long" });

function useNow() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return now;
}

function StatusBar({ now, light }) {
  return (
    <div className={`ios-status${light ? " is-light" : ""}`}>
      <span className="ios-time">{timeFmt.format(now)}</span>
      <span className="ios-island" aria-hidden="true" />
      <span className="ios-indicators" aria-hidden="true">
        <svg viewBox="0 0 18 12" width="18" height="12">
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={i * 4.6} y={9 - i * 3} width="3.2" height={3 + i * 3} rx="0.8" fill="currentColor" />
          ))}
        </svg>
        <svg viewBox="0 0 16 12" width="16" height="12">
          <path d="M8 10.8 10.3 8.4a3.3 3.3 0 0 0-4.6 0ZM3.4 6.1a6.6 6.6 0 0 1 9.2 0l1.4-1.5a8.6 8.6 0 0 0-12 0Zm-2.8-3a10.5 10.5 0 0 1 14.8 0L16 2.2" fill="currentColor" stroke="currentColor" strokeWidth=".4" />
        </svg>
        <span className="ios-batt">
          <span />
        </span>
      </span>
    </div>
  );
}

function AppIcon({ id, label, onOpen, size = 60, showLabel = true }) {
  const app = getApp(id);
  const { Glyph } = app;
  return (
    <button className="ios-icon" onClick={() => onOpen(app)} aria-label={label || app.name}>
      <span className="ios-icon-art" style={{ width: size, height: size }}>
        <Glyph />
        {id === "messages" && <span className="ios-badge">6</span>}
      </span>
      {showLabel && <span className="ios-icon-label">{label || app.name}</span>}
    </button>
  );
}

function LockScreen({ now, onUnlock, wallpaperCss }) {
  const start = useRef(null);
  return (
    <motion.div
      className="ios-lock"
      style={{ background: wallpaperCss }}
      exit={{ y: "-100%", transition: { duration: 0.45, ease: [0.4, 0, 0.2, 1] } }}
      onPointerDown={(e) => (start.current = e.clientY)}
      onPointerUp={(e) => {
        if (start.current === null || start.current - e.clientY > 40 || Math.abs(start.current - e.clientY) < 8) onUnlock();
        start.current = null;
      }}
    >
      <StatusBar now={now} light />
      <div className="ios-lock-clock">
        <span>{lockDate.format(now)}</span>
        <strong>{timeFmt.format(now)}</strong>
      </div>
      <div className="ios-lock-note">
        <img src={profile.avatar} alt="" />
        <div>
          <strong>{profile.name}</strong>
          <span>
            {profile.role} @ {profile.company}
          </span>
        </div>
      </div>
      <div className="ios-lock-hint">
        <ChevronUp size={18} />
        Swipe up or tap to open
      </div>
      <span className="ios-home-bar ios-home-bar--light" />
    </motion.div>
  );
}

export default function Phone() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { theme, wallpaper, setNoteSlug, setFinderLoc, setTextFile } = useWM();
  const now = useNow();
  const [locked, setLocked] = useState(() => {
    try {
      return !sessionStorage.getItem("ios-unlocked");
    } catch {
      return false;
    }
  });
  const wallpaperCss = getWallpaper(wallpaper).css;

  // Which app is open comes from the URL, so links and Back work.
  const appId = HOME.find((h) => {
    const a = getApp(h.id);
    return pathname === a.prefix || pathname.startsWith(`${a.prefix}/`);
  })?.id || (pathname.startsWith("/textedit") ? "textedit" : null);
  const app = appId ? getApp(appId) : null;

  useEffect(() => {
    if (!app) return;
    const rest = decodeURIComponent(pathname.slice(app.prefix.length + 1));
    if (appId === "notes" && rest) setNoteSlug(rest);
    if (appId === "finder") setFinderLoc(rest || "recents");
    if (appId === "textedit" && rest) setTextFile(rest);
  }, [pathname, app, appId, setNoteSlug, setFinderLoc, setTextFile]);

  const openApp = (a) => {
    if (a.id === "finder") navigate("/finder/recents");
    else navigate(a.prefix);
  };
  const goHome = () => navigate("/");
  const unlock = () => {
    setLocked(false);
    try {
      sessionStorage.setItem("ios-unlocked", "1");
    } catch {
      /* ignore */
    }
  };

  const Component = app ? IOS_COMPONENTS[app.id] || app.Component : null;

  return (
    <div className="ios" data-theme={theme}>
      <div className="ios-home" style={{ background: wallpaperCss }}>
        <StatusBar now={now} light />
        <div className="ios-page">
          <div className="ios-widget">
            <img src={profile.avatar} alt="" />
            <div>
              <strong>{profile.name}</strong>
              <span>{profile.role}</span>
              <small>@ {profile.company}</small>
            </div>
          </div>
          <div className="ios-grid">
            {HOME.filter((h) => !DOCK.includes(h.id)).map((h) => (
              <AppIcon key={h.id} id={h.id} label={h.label} onOpen={openApp} />
            ))}
          </div>
          <div className="ios-dots" aria-hidden="true">
            <span className="is-on" />
            <span />
          </div>
        </div>
        <nav className="ios-dock" aria-label="Dock">
          {DOCK.map((id) => (
            <AppIcon key={id} id={id} onOpen={openApp} showLabel={false} />
          ))}
        </nav>
      </div>

      <AnimatePresence>
        {app && (
          <motion.section
            key={app.id}
            className={`ios-app ios-app--${app.id}`}
            initial={{ opacity: 0, scale: 0.86, borderRadius: 40 }}
            animate={{ opacity: 1, scale: 1, borderRadius: 0 }}
            exit={{ opacity: 0, scale: 0.86, borderRadius: 40, transition: { duration: 0.22 } }}
            transition={{ type: "spring", stiffness: 380, damping: 34 }}
            aria-label={app.name}
          >
            <StatusBar now={now} />
            <div className="ios-app-body">
              <Component />
            </div>
            <button className="ios-home-zone" onClick={goHome} aria-label="Go to home screen">
              <span className="ios-home-bar" />
            </button>
          </motion.section>
        )}
      </AnimatePresence>

      <AnimatePresence>{locked && <LockScreen now={now} onUnlock={unlock} wallpaperCss={wallpaperCss} />}</AnimatePresence>
    </div>
  );
}
