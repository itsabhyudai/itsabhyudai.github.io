import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BatteryFull, Bluetooth, Command, Moon, Search, SlidersHorizontal, Sun, Volume2, Wifi } from "lucide-react";
import { APPS, getApp } from "./apps";
import { useWM } from "./WindowManager";
import { profile } from "../data/site";

const clockFmt = new Intl.DateTimeFormat("en-GB", {
  weekday: "short",
  day: "numeric",
  month: "short",
  hour: "numeric",
  minute: "2-digit",
  second: "2-digit",
  hour12: true,
});

function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="mb-clock">
      {clockFmt
        .format(now)
        .replace(",", "")
        .replace(/\b(am|pm)\b/, (m) => m.toUpperCase())}
    </span>
  );
}

// A menu-bar button with a dropdown that closes on outside click.
function Menu({ label, bold, align = "left", children, ariaLabel }) {
  const [openMenu, setOpenMenu] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!openMenu) return;
    const onDown = (e) => !ref.current?.contains(e.target) && setOpenMenu(false);
    window.addEventListener("pointerdown", onDown);
    return () => window.removeEventListener("pointerdown", onDown);
  }, [openMenu]);

  return (
    <div className="mb-menu" ref={ref}>
      <button
        className={`mb-item${bold ? " mb-bold" : ""}${openMenu ? " is-open" : ""}`}
        onClick={() => setOpenMenu((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={openMenu}
        aria-label={ariaLabel}
      >
        {label}
      </button>
      {openMenu && (
        <div className={`mb-dropdown mb-dropdown--${align}`} role="menu" onClick={() => setOpenMenu(false)}>
          {children}
        </div>
      )}
    </div>
  );
}

function ControlCentre() {
  const { theme, setAppearance } = useWM();
  const navigate = useNavigate();
  const [wifi, setWifi] = useState(true);
  const [bt, setBt] = useState(true);
  return (
    <div className="cc" onClick={(e) => e.stopPropagation()}>
      <div className="cc-row">
        <button className={`cc-tile${wifi ? " is-on" : ""}`} onClick={() => setWifi((v) => !v)}>
          <Wifi size={16} /> <span>Wi-Fi<small>{wifi ? "portfolio-5G" : "Off"}</small></span>
        </button>
        <button className={`cc-tile${bt ? " is-on" : ""}`} onClick={() => setBt((v) => !v)}>
          <Bluetooth size={16} /> <span>Bluetooth<small>{bt ? "On" : "Off"}</small></span>
        </button>
      </div>
      <button className="cc-wide" onClick={() => setAppearance(theme === "dark" ? "light" : "dark")}>
        {theme === "dark" ? <Moon size={16} /> : <Sun size={16} />}
        <span>
          {theme === "dark" ? "Dark" : "Light"} Mode<small>click to switch</small>
        </span>
      </button>
      <div className="cc-wide cc-slider">
        <Volume2 size={16} />
        <input type="range" defaultValue={70} aria-label="Volume" />
      </div>
      <button className="cc-link" onClick={() => navigate("/settings")}>
        Wallpaper & appearance…
      </button>
    </div>
  );
}

export default function MenuBar() {
  const { focusedId } = useWM();
  const navigate = useNavigate();
  const appName = getApp(focusedId)?.name || "Finder";
  const go = (path) => navigate(path);

  return (
    <nav className="menubar" aria-label="Menu bar">
      <div className="mb-left">
        <Menu label={<Command size={14} strokeWidth={2.4} />} ariaLabel="Portfolio menu">
          <button role="menuitem" onClick={() => go("/settings")}>About This Portfolio</button>
          <hr />
          <button role="menuitem" onClick={() => go("/preview")}>Resume…</button>
          <button role="menuitem" onClick={() => go("/mail")}>Contact…</button>
          <hr />
          <a role="menuitem" href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          <a role="menuitem" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
        </Menu>
        <Menu label={appName} bold>
          <button role="menuitem" onClick={() => go("/notes/about-me")}>About {profile.firstName}</button>
          <button role="menuitem" onClick={() => go("/settings")}>Settings…</button>
        </Menu>
        <Menu label="File">
          <button role="menuitem" onClick={() => go("/textedit/" + encodeURIComponent("~/Desktop/read-me.txt"))}>Open read-me.txt</button>
          <button role="menuitem" onClick={() => go("/preview")}>Open resume.pdf</button>
        </Menu>
        <span className="mb-item mb-static">Edit</span>
        <span className="mb-item mb-static">View</span>
        <Menu label="Window">
          {APPS.map((a) => (
            <button key={a.id} role="menuitem" onClick={() => go(a.prefix)}>
              {a.name}
            </button>
          ))}
        </Menu>
        <Menu label="Help">
          <button role="menuitem" onClick={() => go("/terminal")}>Open Terminal — type “help”</button>
          <button role="menuitem" onClick={() => go("/claude")}>Ask Claude about me</button>
        </Menu>
      </div>
      <div className="mb-right">
        <BatteryFull size={17} aria-label="Battery" />
        <Wifi size={15} aria-label="Wi-Fi" />
        <Search size={14} aria-hidden="true" />
        <Menu label={<SlidersHorizontal size={14} />} align="right" ariaLabel="Control Centre">
          <ControlCentre />
        </Menu>
        <Clock />
      </div>
    </nav>
  );
}
