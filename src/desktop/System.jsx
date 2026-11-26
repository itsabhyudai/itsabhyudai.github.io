import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Lock, Power, Search } from "lucide-react";
import { useWM } from "../core/WindowManager";
import { APPS, AppTile } from "../core/registry";
import { SystemLogo } from "../icons/AppIcons";
import { getWallpaper } from "../core/wallpapers";
import { notes } from "../data/notes";
import { fs } from "../data/fs";
import { profile } from "../data/site";

const timeFmt = new Intl.DateTimeFormat("en-GB", { hour: "numeric", minute: "2-digit", hour12: true });
const dateFmt = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long" });

function useNow() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return now;
}

// Boot, sleep, lock and shut-down screens.
export function PowerScreen() {
  const { power, setPower, wallpaper } = useWM();
  const now = useNow();

  useEffect(() => {
    if (power !== "boot") return;
    const t = setTimeout(() => {
      try {
        sessionStorage.setItem("booted", "1");
      } catch {
        /* ignore */
      }
      setPower("on");
    }, 2200);
    return () => clearTimeout(t);
  }, [power, setPower]);

  useEffect(() => {
    if (power !== "sleep" && power !== "lock") return;
    const wake = (e) => {
      if (power === "sleep") setPower("lock");
      else if (e.key === "Enter") setPower("on");
    };
    window.addEventListener("keydown", wake);
    return () => window.removeEventListener("keydown", wake);
  }, [power, setPower]);

  return (
    <AnimatePresence>
      {power === "boot" && (
        <motion.div key="boot" className="power power-boot" initial={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.5 } }}>
          <SystemLogo size={72} />
          <div className="boot-bar">
            <span />
          </div>
        </motion.div>
      )}
      {power === "sleep" && (
        <motion.div key="sleep" className="power power-black" onClick={() => setPower("lock")} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
      )}
      {power === "off" && (
        <motion.div key="off" className="power power-black" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button className="power-on" onClick={() => setPower("boot")}>
            <Power size={22} /> <span>Power on</span>
          </button>
        </motion.div>
      )}
      {power === "lock" && (
        <motion.div
          key="lock"
          className="power power-lock"
          style={{ background: getWallpaper(wallpaper).css }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.3 } }}
        >
          <div className="lock-clock">
            <span>{dateFmt.format(now)}</span>
            <strong>{timeFmt.format(now).replace(/\s?(am|pm)/i, "")}</strong>
          </div>
          <div className="lock-user">
            <img src={profile.avatar} alt="" />
            <strong>{profile.name}</strong>
            <button className="lock-btn" onClick={() => setPower("on")} autoFocus>
              <Lock size={13} /> Click or press Enter to unlock
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// "About This Portfolio" and "Force Quit" dialogs.
export function Dialogs() {
  const { dialog, setDialog, wins, close } = useWM();
  const navigate = useNavigate();
  const [sel, setSel] = useState(null);
  const running = APPS.filter((a) => wins[a.id]?.open);

  if (!dialog) return null;
  return (
    <div className="dialog-scrim" onPointerDown={(e) => e.target === e.currentTarget && setDialog(null)}>
      {dialog === "about" && (
        <div className="dialog about-mac" role="dialog" aria-label="About this portfolio">
          <button className="tl tl-close dialog-close" aria-label="Close" onClick={() => setDialog(null)} />
          <img src={profile.avatar} alt="" />
          <h2>{profile.firstName}&rsquo;s Portfolio</h2>
          <p className="about-sub">14-inch, 2026</p>
          <dl>
            <dt>Chip</dt>
            <dd>Curiosity M-series</dd>
            <dt>Memory</dt>
            <dd>Remembers every bug, eventually</dd>
            <dt>Role</dt>
            <dd>
              {profile.role} @ {profile.company}
            </dd>
            <dt>Serial number</dt>
            <dd>AI-ENG-2026</dd>
            <dt>OS</dt>
            <dd>PortfolioOS 1.0</dd>
          </dl>
          <button
            className="btn btn-ghost"
            onClick={() => {
              setDialog(null);
              navigate("/settings");
            }}
          >
            More Info…
          </button>
        </div>
      )}
      {dialog === "forcequit" && (
        <div className="dialog force-quit" role="dialog" aria-label="Force Quit Applications">
          <h3>Force Quit Applications</h3>
          <p>If an app doesn&rsquo;t respond for a while, select its name and click Force Quit.</p>
          <div className="fq-list">
            {running.length === 0 && <span className="fq-empty">No apps are open.</span>}
            {running.map((a) => (
              <button key={a.id} className={`fq-row${sel === a.id ? " is-sel" : ""}`} onClick={() => setSel(a.id)}>
                <AppTile app={a} size={18} /> {a.name}
              </button>
            ))}
          </div>
          <div className="dialog-actions">
            <button className="btn btn-ghost" onClick={() => setDialog(null)}>
              Cancel
            </button>
            <button
              className="btn"
              disabled={!sel}
              onClick={() => {
                close(sel);
                setSel(null);
              }}
            >
              Force Quit
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// Spotlight: search apps, notes and files. Open with the menu-bar search
// icon or Ctrl/⌘ + K.
export function Spotlight() {
  const { spotlight, setSpotlight } = useWM();
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSpotlight((v) => !v);
      } else if (e.key === "Escape") setSpotlight(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setSpotlight]);

  const items = useMemo(() => {
    const files = [];
    const walk = (node, path) =>
      Object.entries(node.children).forEach(([n, c]) =>
        c.type === "dir" ? walk(c, `${path}/${n}`) : files.push({ name: n, path: `${path}/${n}`, kind: c.kind })
      );
    walk(fs, "~");
    return [
      ...APPS.filter((a) => !a.hidden).map((a) => ({ group: "Applications", label: a.name, app: a, go: a.prefix })),
      ...notes.map((n) => ({ group: "Notes", label: n.title, Icon: n.Icon, go: `/notes/${n.slug}` })),
      ...files.map((f) => ({
        group: "Documents",
        label: f.name,
        go: f.kind === "pdf" ? "/preview" : `/textedit/${encodeURIComponent(f.path)}`,
      })),
    ];
  }, []);

  const results = q.trim()
    ? items.filter((i) => i.label.toLowerCase().includes(q.trim().toLowerCase())).slice(0, 9)
    : items.filter((i) => i.group === "Applications").slice(0, 6);

  const choose = (r) => {
    if (!r) return;
    navigate(r.go);
    setSpotlight(false);
    setQ("");
  };

  if (!spotlight) return null;
  return (
    <div className="dialog-scrim spot-scrim" onPointerDown={(e) => e.target === e.currentTarget && setSpotlight(false)}>
      <div className="spotlight" role="dialog" aria-label="Spotlight">
        <label className="spot-input">
          <Search size={20} />
          <input
            ref={inputRef}
            autoFocus
            value={q}
            placeholder="Spotlight Search"
            onChange={(e) => {
              setQ(e.target.value);
              setIdx(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") setIdx((i) => Math.min(i + 1, results.length - 1));
              if (e.key === "ArrowUp") setIdx((i) => Math.max(i - 1, 0));
              if (e.key === "Enter") choose(results[idx]);
            }}
          />
        </label>
        {results.length > 0 && (
          <div className="spot-results">
            {results.map((r, i) => (
              <button key={`${r.group}${r.label}`} className={`spot-row${i === idx ? " is-sel" : ""}`} onMouseEnter={() => setIdx(i)} onClick={() => choose(r)}>
                {r.app ? <AppTile app={r.app} size={22} /> : r.Icon ? <r.Icon className="hi spot-icon" aria-hidden="true" /> : <span className="spot-dot" />}
                <span>{r.label}</span>
                <small>{r.group}</small>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// Right-click menu on the empty desktop.
export function DesktopMenu({ at, onClose }) {
  const { setDialog } = useWM();
  const navigate = useNavigate();
  if (!at) return null;
  const item = (label, fn) => (
    <button
      onClick={() => {
        fn?.();
        onClose();
      }}
      disabled={!fn}
    >
      {label}
    </button>
  );
  return (
    <div className="ctx" style={{ left: at.x, top: at.y }} onPointerDown={(e) => e.stopPropagation()}>
      {item("New Folder")}
      <hr />
      {item("Get Info", () => setDialog("about"))}
      {item("Change Wallpaper…", () => navigate("/settings/appearance"))}
      <hr />
      {item("Open Terminal", () => navigate("/terminal"))}
      {item("Ask Claude about me", () => navigate("/claude"))}
      <hr />
      {item("Use Stacks")}
      {item("Show View Options")}
    </div>
  );
}
