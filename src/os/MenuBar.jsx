import { useEffect, useRef, useState } from "react";
import { BatteryFull, Command, Search, Wifi } from "lucide-react";
import { APPS, getApp } from "./apps";
import { useWM } from "./WindowManager";
import { profile } from "../data/site";

const clockFmt = new Intl.DateTimeFormat("en-GB", {
  weekday: "short",
  day: "numeric",
  month: "short",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return <span className="mb-clock">{clockFmt.format(now).replace(",", "").replace(/\b(am|pm)\b/, (m) => m.toUpperCase())}</span>;
}

function Menu({ label, bold, children }) {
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
      >
        {label}
      </button>
      {openMenu && (
        <div className="mb-dropdown" role="menu" onClick={() => setOpenMenu(false)}>
          {children}
        </div>
      )}
    </div>
  );
}

export default function MenuBar() {
  const { focusedId, open } = useWM();
  const appName = getApp(focusedId)?.name || "Finder";

  return (
    <nav className="menubar" aria-label="Menu bar">
      <div className="mb-left">
        <Menu label={<Command size={14} strokeWidth={2.2} aria-label="Portfolio menu" />}>
          <div className="mb-dd-head">
            <strong>{profile.name}</strong>
            <span>
              {profile.role} @ {profile.company}
            </span>
          </div>
          <button role="menuitem" onClick={() => open("notes")}>About me</button>
          <button role="menuitem" onClick={() => open("preview")}>Resume</button>
          <hr />
          <a role="menuitem" href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          <a role="menuitem" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
        </Menu>
        <Menu label={appName} bold>
          <button role="menuitem" onClick={() => open("notes")}>About {profile.firstName}</button>
          <button role="menuitem" onClick={() => open("mail")}>Contact…</button>
        </Menu>
        <span className="mb-item mb-static">File</span>
        <span className="mb-item mb-static">Edit</span>
        <span className="mb-item mb-static">View</span>
        <Menu label="Window">
          {APPS.map((a) => (
            <button key={a.id} role="menuitem" onClick={() => open(a.id)}>
              {a.name}
            </button>
          ))}
        </Menu>
        <Menu label="Help">
          <button role="menuitem" onClick={() => open("terminal")}>Open Terminal — type “help”</button>
        </Menu>
      </div>
      <div className="mb-right">
        <BatteryFull size={16} aria-hidden="true" />
        <Wifi size={15} aria-hidden="true" />
        <Search size={14} aria-hidden="true" />
        <Clock />
      </div>
    </nav>
  );
}
