import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import { useWM } from "../core/WindowManager";
import { getApp } from "../core/registry";
import { getWallpaper } from "../core/wallpapers";
import IosNotes from "./IosNotes";
import IosMessages from "./IosMessages";
import IosFiles from "./IosFiles";
import StatusBar, { useNow } from "./StatusBar";
import HomeScreen, { DOCK, PAGE1, Spotlight } from "./HomeScreen";
import { AppSwitcher, ControlCentre, LockScreen, NotificationCentre } from "./Overlays";

// iOS versions of a few apps; the rest reuse the desktop components.
const IOS_COMPONENTS = { notes: IosNotes, messages: IosMessages, finder: IosFiles };
// Apps without a home-screen icon that files and widgets still open.
const PHONE_APPS = [...PAGE1, ...DOCK, "preview", "textedit"];
const W = () => window.innerWidth;
const H = () => window.innerHeight;

// Where an app should zoom from / to: its home-screen icon if visible,
// otherwise the middle of the screen.
function iconTarget(id) {
  const icons = [...document.querySelectorAll(`.ios-home [data-app="${id}"] .ios-icon-art`)];
  const r = icons.map((i) => i.getBoundingClientRect()).find((b) => b.left >= 0 && b.right <= W() && b.width > 0);
  if (!r) return { x: 0, y: H() * 0.15, scale: 0.5, opacity: 0 };
  return {
    x: r.left + r.width / 2 - W() / 2,
    y: r.top + r.height / 2 - H() / 2,
    scale: r.width / W(),
    opacity: 0,
  };
}

const appVariants = {
  from: (t) => ({ ...(t || { x: 0, y: 0, scale: 0.86, opacity: 0 }), borderRadius: 60 }),
  open: { x: 0, y: 0, scale: 1, opacity: 1, borderRadius: 0, transition: { type: "spring", stiffness: 300, damping: 32 } },
  to: (t) => ({ ...(t || { x: 0, y: 0, scale: 0.86, opacity: 0 }), borderRadius: 60, transition: { type: "spring", stiffness: 320, damping: 34 } }),
};

export default function Phone() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { theme, wallpaper, setNoteSlug, setFinderLoc, setTextFile } = useWM();
  const now = useNow();
  const wallpaperCss = getWallpaper(wallpaper).css;

  const [locked, setLocked] = useState(() => {
    try {
      return !sessionStorage.getItem("ios-unlocked");
    } catch {
      return false;
    }
  });
  const [overlay, setOverlay] = useState(null); // "nc" | "cc" | "switcher" | "spotlight"
  const [zoom, setZoom] = useState(null); // icon target for the open/close animation

  // Which app is open comes from the URL, so links and Back work.
  const appId =
    PHONE_APPS.find((id) => {
      const a = getApp(id);
      return pathname === a.prefix || pathname.startsWith(`${a.prefix}/`);
    }) || null;
  const app = appId ? getApp(appId) : null;
  const Component = app ? IOS_COMPONENTS[app.id] || app.Component : null;
  const [recents, setRecents] = useState(() => (appId ? [appId] : []));

  useEffect(() => {
    if (!app) return;
    const rest = decodeURIComponent(pathname.slice(app.prefix.length + 1));
    if (appId === "notes" && rest) setNoteSlug(rest);
    if (appId === "finder") setFinderLoc(rest || "recents");
    if (appId === "textedit" && rest) setTextFile(rest);
  }, [pathname, app, appId, setNoteSlug, setFinderLoc, setTextFile]);

  const openApp = useCallback(
    (id, _el, path) => {
      setZoom(iconTarget(id));
      setOverlay(null);
      setRecents((r) => [id, ...r.filter((x) => x !== id)].slice(0, 8));
      navigate(path || getApp(id).prefix);
    },
    [navigate]
  );

  const goHome = useCallback(() => {
    setZoom(appId ? iconTarget(appId) : null);
    setOverlay(null);
    navigate("/");
  }, [appId, navigate]);

  const unlock = () => {
    setLocked(false);
    try {
      sessionStorage.setItem("ios-unlocked", "1");
    } catch {
      /* ignore */
    }
  };

  // ---- swipe up from the home indicator ----
  // Short swipe → home (app shrinks into its icon). Swipe up and hold → App Switcher.
  const dragY = useMotionValue(0);
  const liveScale = useTransform(dragY, [-320, 0], [0.6, 1]);
  const liveRadius = useTransform(dragY, [-120, 0], [44, 0]);
  const g = useRef(null);

  const onBarDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    g.current = { y: e.clientY, t: performance.now(), last: performance.now(), moved: false };
  };
  const onBarMove = (e) => {
    if (!g.current) return;
    const dy = Math.min(0, e.clientY - g.current.y);
    if (Math.abs(e.clientY - g.current.y) > 4) {
      g.current.moved = true;
      if (Math.abs(dy - dragY.get()) > 2) g.current.last = performance.now();
    }
    dragY.set(dy);
  };
  const onBarUp = () => {
    if (!g.current) return;
    const dy = dragY.get();
    const held = performance.now() - g.current.last > 280;
    const tap = !g.current.moved;
    g.current = null;
    if (tap || (dy < -60 && !held)) {
      goHome();
      animate(dragY, 0, { duration: 0.3 });
    } else if (dy < -60 && held) {
      setOverlay("switcher");
      animate(dragY, 0, { duration: 0.25 });
    } else {
      animate(dragY, 0, { type: "spring", stiffness: 500, damping: 35 });
    }
  };

  // ---- pull down from the top edge: left → Notification Centre, right → Control Centre ----
  const top = useRef(null);
  const onTopDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    top.current = { x: e.clientX, y: e.clientY };
  };
  const onTopUp = (e) => {
    if (!top.current) return;
    const dy = e.clientY - top.current.y;
    const right = top.current.x > W() * 0.62;
    top.current = null;
    if (dy > 30 || Math.abs(dy) < 6) setOverlay(right ? "cc" : "nc");
  };

  return (
    <div className="ios" data-theme={theme}>
      <div className="ios-home" style={{ background: wallpaperCss }}>
        <StatusBar now={now} light />
        <HomeScreen now={now} onOpen={openApp} onSpotlight={() => setOverlay("spotlight")} />
      </div>

      <AnimatePresence custom={zoom}>
        {app && (
          <motion.section
            key={app.id}
            className={`ios-app ios-app--${app.id}`}
            custom={zoom}
            variants={appVariants}
            initial="from"
            animate="open"
            exit="to"
            aria-label={app.name}
          >
            <motion.div className="ios-app-inner" style={{ y: dragY, scale: liveScale, borderRadius: liveRadius }}>
              <StatusBar now={now} />
              <div className="ios-app-body">
                <Component />
              </div>
            </motion.div>
            <div
              className="ios-home-zone"
              role="button"
              tabIndex={0}
              aria-label="Swipe up or tap to go home; swipe up and hold for recent apps"
              onPointerDown={onBarDown}
              onPointerMove={onBarMove}
              onPointerUp={onBarUp}
              onPointerCancel={onBarUp}
              onKeyDown={(e) => e.key === "Enter" && goHome()}
            >
              <span className="ios-home-bar" />
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {!locked && (
        <div
          className="ios-top-zone"
          onPointerDown={onTopDown}
          onPointerUp={onTopUp}
          onPointerCancel={() => (top.current = null)}
          aria-label="Pull down for Notification Centre (left) or Control Centre (right)"
        />
      )}

      <AnimatePresence>
        {overlay === "nc" && (
          <NotificationCentre key="nc" now={now} wallpaperCss={wallpaperCss} onClose={() => setOverlay(null)} onOpen={openApp} />
        )}
        {overlay === "cc" && <ControlCentre key="cc" onClose={() => setOverlay(null)} onOpen={openApp} />}
        {overlay === "switcher" && (
          <AppSwitcher
            key="sw"
            recents={recents}
            components={IOS_COMPONENTS}
            onOpen={openApp}
            onKill={(id) => {
              setRecents((r) => r.filter((x) => x !== id));
              if (id === appId) navigate("/");
            }}
            onClose={goHome}
          />
        )}
      </AnimatePresence>
      {overlay === "spotlight" && <Spotlight onOpen={openApp} onClose={() => setOverlay(null)} />}

      <AnimatePresence>{locked && <LockScreen now={now} onUnlock={unlock} wallpaperCss={wallpaperCss} />}</AnimatePresence>
    </div>
  );
}
