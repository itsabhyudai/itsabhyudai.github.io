import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Airplay,
  Bluetooth,
  Calculator,
  Camera,
  ChevronUp,
  Flashlight,
  Moon,
  Music2,
  Plane,
  RadioTower,
  Sun,
  Timer,
  Volume2,
  Wifi,
  X,
} from "lucide-react";
import { getApp } from "../core/registry";
import { useWM } from "../core/WindowManager";
import StatusBar, { timeFmt } from "./StatusBar";
import { labelFor, phoneApp } from "./HomeScreen";
import { profile } from "../data/site";
import { threads } from "../data/messages";

const dateLong = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long" });

// Drag the sheet up to dismiss (or tap empty space).
function useDismissDrag(onClose) {
  const start = useRef(null);
  return {
    onPointerDown: (e) => (start.current = e.clientY),
    onPointerUp: (e) => {
      if (start.current !== null && start.current - e.clientY > 50) onClose();
      start.current = null;
    },
  };
}

export function LockScreen({ now, onUnlock, wallpaperCss }) {
  const start = useRef(null);
  return (
    <motion.div
      className="ios-lock"
      style={{ background: wallpaperCss }}
      exit={{ y: "-100%", transition: { duration: 0.45, ease: [0.4, 0, 0.2, 1] } }}
      onPointerDown={(e) => (start.current = e.clientY)}
      onPointerUp={(e) => {
        const dy = start.current === null ? 0 : start.current - e.clientY;
        if (dy > 40 || Math.abs(dy) < 8) onUnlock();
        start.current = null;
      }}
    >
      <StatusBar now={now} light />
      <div className="ios-lock-clock">
        <span>{dateLong.format(now)}</span>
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
      <div className="ios-lock-actions" aria-hidden="true">
        <span>
          <Flashlight size={20} />
        </span>
        <span>
          <Camera size={20} />
        </span>
      </div>
      <div className="ios-lock-hint">
        <ChevronUp size={18} />
        Swipe up or tap to open
      </div>
      <span className="ios-home-bar ios-home-bar--light" />
    </motion.div>
  );
}

export function NotificationCentre({ now, onClose, onOpen, wallpaperCss }) {
  const drag = useDismissDrag(onClose);
  const items = [
    { app: "messages", title: threads[0].name, text: threads[0].messages[2].text, time: "now" },
    { app: "claude", title: "Claude", text: `Ask me anything about ${profile.firstName}'s work.`, time: "5m ago" },
    { app: "notes", title: "Notes", text: "about me, updated today", time: "1h ago" },
    { app: "linkedin", title: "LinkedIn", text: `${profile.name} · ${profile.role} @ ${profile.company}`, time: "2h ago" },
  ];
  return (
    <motion.div
      className="ios-nc"
      style={{ background: wallpaperCss }}
      initial={{ y: "-100%" }}
      animate={{ y: 0 }}
      exit={{ y: "-100%" }}
      transition={{ type: "spring", stiffness: 380, damping: 38 }}
      {...drag}
    >
      <div className="ios-nc-scrim" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <StatusBar now={now} light />
        <div className="ios-lock-clock ios-nc-clock">
          <span>{dateLong.format(now)}</span>
          <strong>{timeFmt.format(now)}</strong>
        </div>
        <div className="ios-nc-list">
          <div className="ios-nc-head">Notification Centre</div>
          {items.map((n) => {
            const { Glyph } = phoneApp(n.app);
            return (
              <button key={n.app} className="ios-notif" onClick={() => onOpen(n.app)}>
                <span className="ios-notif-ico">
                  <Glyph />
                </span>
                <span className="ios-notif-text">
                  <span className="ios-notif-top">
                    <strong>{n.title}</strong>
                    <small>{n.time}</small>
                  </span>
                  <span>{n.text}</span>
                </span>
              </button>
            );
          })}
        </div>
        <span className="ios-home-bar ios-home-bar--light" />
      </div>
    </motion.div>
  );
}

// iOS-style vertical slider: the white fill follows your finger.
function VSlider({ Icon, label, initial }) {
  const [v, setV] = useState(initial);
  const set = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setV(Math.round(Math.min(100, Math.max(0, ((r.bottom - e.clientY) / r.height) * 100))));
  };
  return (
    <div
      className="cc-mod cc-slider-v"
      role="slider"
      aria-label={label}
      aria-valuenow={v}
      aria-valuemin={0}
      aria-valuemax={100}
      tabIndex={0}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        set(e);
      }}
      onPointerMove={(e) => e.buttons && set(e)}
      onKeyDown={(e) => {
        if (e.key === "ArrowUp") setV((x) => Math.min(100, x + 10));
        if (e.key === "ArrowDown") setV((x) => Math.max(0, x - 10));
      }}
    >
      <span className="cc-fill" style={{ height: `${v}%` }} />
      <Icon size={18} className="cc-slider-ico" />
    </div>
  );
}

function Toggle({ on, onClick, Icon, color = "#0a84ff", label }) {
  return (
    <button className={`cc-round${on ? " is-on" : ""}`} style={on ? { background: color } : undefined} onClick={onClick} aria-label={label} aria-pressed={on}>
      <Icon size={20} />
    </button>
  );
}

export function ControlCentre({ onClose, onOpen, nowPlaying }) {
  const { theme, setAppearance } = useWM();
  const [t, setT] = useState({ plane: false, cell: true, wifi: true, bt: true, rot: false, torch: false });
  const flip = (k) => () => setT((s) => ({ ...s, [k]: !s[k] }));
  const drag = useDismissDrag(onClose);
  return (
    <motion.div
      className="ios-cc"
      initial={{ opacity: 0, scale: 1.08 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.08 }}
      transition={{ duration: 0.22 }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      {...drag}
    >
      <div className="ios-cc-grid" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <div className="cc-mod cc-conn">
          <Toggle on={t.plane} onClick={flip("plane")} Icon={Plane} color="#ff9f0a" label="Aeroplane mode" />
          <Toggle on={t.cell} onClick={flip("cell")} Icon={RadioTower} color="#30d158" label="Mobile data" />
          <Toggle on={t.wifi} onClick={flip("wifi")} Icon={Wifi} label="Wi-Fi" />
          <Toggle on={t.bt} onClick={flip("bt")} Icon={Bluetooth} label="Bluetooth" />
        </div>
        <button className="cc-mod cc-music" onClick={() => onOpen("music")}>
          <Music2 size={18} />
          <strong>{nowPlaying ? nowPlaying.title : "Not Playing"}</strong>
          <span>{nowPlaying ? nowPlaying.artist : "Tap to open Music"}</span>
        </button>
        <button className="cc-mod cc-half" onClick={() => setAppearance(theme === "dark" ? "light" : "dark")}>
          {theme === "dark" ? <Moon size={20} /> : <Sun size={20} />}
          <span>{theme === "dark" ? "Dark" : "Light"}</span>
        </button>
        <button className="cc-mod cc-half" aria-label="Screen mirroring">
          <Airplay size={20} />
          <span>Mirroring</span>
        </button>
        <VSlider Icon={Sun} label="Brightness" initial={70} />
        <VSlider Icon={Volume2} label="Volume" initial={45} />
        <div className="cc-row-small">
          <Toggle on={t.torch} onClick={flip("torch")} Icon={Flashlight} color="#fff" label="Torch" />
          <Toggle on={false} onClick={() => {}} Icon={Timer} label="Timer" />
          <Toggle on={false} onClick={() => {}} Icon={Calculator} label="Calculator" />
          <Toggle on={false} onClick={() => onOpen("photos")} Icon={Camera} label="Camera" />
        </div>
      </div>
    </motion.div>
  );
}

export function AppSwitcher({ recents, components, onOpen, onClose, onKill }) {
  return (
    <motion.div
      className="ios-switcher"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {recents.length === 0 ? (
        <p className="ios-switcher-empty" onClick={onClose}>
          No Recent Apps
        </p>
      ) : (
        <div className="ios-switcher-row" onClick={(e) => e.target === e.currentTarget && onClose()}>
          {recents.map((id) => {
            const app = getApp(id);
            const Comp = components[id] || app.Component;
            const { Glyph } = phoneApp(id);
            return (
              <motion.div
                key={id}
                className="ios-card-wrap"
                drag="y"
                dragConstraints={{ top: 0, bottom: 0 }}
                dragElastic={{ top: 0.9, bottom: 0.1 }}
                onDragEnd={(_, info) => info.offset.y < -120 && onKill(id)}
                exit={{ y: -600, opacity: 0 }}
                layout
              >
                <div className="ios-card-label">
                  <span className="ios-card-ico">
                    <Glyph />
                  </span>
                  {labelFor(id)}
                </div>
                <div
                  className="ios-card"
                  role="button"
                  tabIndex={0}
                  onClick={() => onOpen(id)}
                  onKeyDown={(e) => e.key === "Enter" && onOpen(id)}
                  aria-label={`Open ${labelFor(id)}`}
                >
                  <div className="ios-card-inner" aria-hidden="true" inert>
                    <Comp />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
      <button className="ios-switcher-close" onClick={onClose} aria-label="Close app switcher">
        <X size={18} />
      </button>
    </motion.div>
  );
}
