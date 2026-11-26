import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import { FileText } from "lucide-react";
import MenuBar from "./MenuBar";
import { DesktopMenu, Dialogs, PowerScreen, Spotlight } from "./System";
import Dock from "./Dock";
import Window from "./Window";
import { APPS, appFromPath, getApp } from "../core/registry";
import { useWM } from "../core/WindowManager";
import { getWallpaper } from "../core/wallpapers";
import { fs } from "../data/fs";

// URL for the focused app, including in-app state (note, folder, file).
function routeFor(id, { noteSlug, finderLoc, textFile }) {
  if (id === "notes") return `/notes/${noteSlug}`;
  if (id === "finder") return `/finder/${finderLoc}`;
  if (id === "textedit") return `/textedit/${encodeURIComponent(textFile)}`;
  return getApp(id).prefix;
}

const desktopFiles = Object.entries(fs.children.Desktop.children);

export default function Desktop() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const wm = useWM();
  const { wins, focusedId, open, noteSlug, setNoteSlug, finderLoc, setFinderLoc, textFile, setTextFile, theme, wallpaper } = wm;
  const areaRef = useRef(null);
  const hadFocus = useRef(false);
  const [selected, setSelected] = useState(null);
  const [ctx, setCtx] = useState(null);

  // First visit lands on the "about me" note.
  useEffect(() => {
    if (pathname === "/") navigate("/notes/about-me", { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // URL → window: a deep link (or in-app navigation) opens and focuses the app.
  useEffect(() => {
    const id = appFromPath(pathname);
    if (!id) return;
    const rest = decodeURIComponent(pathname.slice(getApp(id).prefix.length + 1));
    if (id === "notes" && rest) setNoteSlug(rest);
    if (id === "finder" && rest) setFinderLoc(rest);
    if (id === "textedit" && rest) setTextFile(rest);
    const w = wins[id];
    if (!(w?.open && !w.minimized && focusedId === id)) open(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Window → URL: the focused app is always reflected in the address bar.
  useEffect(() => {
    if (focusedId) hadFocus.current = true;
    if (!focusedId) {
      if (hadFocus.current && pathname !== "/") navigate("/");
      return;
    }
    const target = routeFor(focusedId, { noteSlug, finderLoc, textFile });
    if (pathname !== target) navigate(target);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusedId, noteSlug, finderLoc, textFile]);

  const openFile = (name, node) => {
    if (node.kind === "pdf") navigate("/preview");
    else navigate(`/textedit/${encodeURIComponent(`~/Desktop/${name}`)}`);
  };

  return (
    <div
      className="desktop"
      data-theme={theme}
      style={{ background: getWallpaper(wallpaper).css }}
      onPointerDown={() => setCtx(null)}
    >
      <MenuBar />
      <main
        className="desktop-area"
        ref={areaRef}
        onPointerDown={(e) => e.target === e.currentTarget && setSelected(null)}
        onContextMenu={(e) => {
          if (e.target !== e.currentTarget) return;
          e.preventDefault();
          setCtx({ x: Math.min(e.clientX, window.innerWidth - 230), y: e.clientY });
        }}
      >
        <div className="desk-icons">
          {desktopFiles.map(([name, node]) => (
            <button
              key={name}
              className={`desk-icon${selected === name ? " is-selected" : ""}`}
              onClick={() => setSelected(name)}
              onDoubleClick={() => openFile(name, node)}
              onKeyDown={(e) => e.key === "Enter" && openFile(name, node)}
              aria-label={`${name} (double-click to open)`}
            >
              <span className={`file-glyph file-${node.kind}`}>
                <FileText aria-hidden="true" />
                <span className="file-ext">{node.kind.toUpperCase()}</span>
              </span>
              <span className="desk-icon-name">{name}</span>
            </button>
          ))}
        </div>
        <AnimatePresence>
          {APPS.filter((a) => wins[a.id]?.open).map((a) => (
            <Window key={a.id} app={a} constraintsRef={areaRef} />
          ))}
        </AnimatePresence>
      </main>
      <Dock />
      <DesktopMenu at={ctx} onClose={() => setCtx(null)} />
      <Dialogs />
      <Spotlight />
      <PowerScreen />
    </div>
  );
}
