import { useEffect, useRef } from "react";
import { AnimatePresence } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import MenuBar from "./MenuBar";
import Dock from "./Dock";
import Window from "./Window";
import { APPS, appFromPath, getApp } from "./apps";
import { useWM } from "./WindowManager";

export default function Desktop() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { wins, focusedId, open, noteSlug, setNoteSlug } = useWM();
  const areaRef = useRef(null);
  const hadFocus = useRef(false);

  // First visit lands on the "about me" note.
  useEffect(() => {
    if (pathname === "/") navigate("/notes/about-me", { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // URL → window: opening /terminal (or a deep link) opens and focuses it.
  useEffect(() => {
    const id = appFromPath(pathname);
    if (!id) return;
    if (id === "notes") {
      const slug = pathname.split("/")[2];
      if (slug) setNoteSlug(slug);
    }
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
    const target = focusedId === "notes" ? `/notes/${noteSlug}` : getApp(focusedId).route;
    if (pathname !== target) navigate(target);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusedId, noteSlug]);

  return (
    <div className="desktop">
      <MenuBar />
      <main className="desktop-area" ref={areaRef}>
        <AnimatePresence>
          {APPS.filter((a) => wins[a.id]?.open).map((a) => (
            <Window key={a.id} app={a} constraintsRef={areaRef} />
          ))}
        </AnimatePresence>
      </main>
      <Dock />
    </div>
  );
}
