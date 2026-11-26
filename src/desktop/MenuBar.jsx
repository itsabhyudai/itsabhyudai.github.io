import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bluetooth, Cast, Moon, Search, SlidersHorizontal, Sun, Volume2, Wifi } from "lucide-react";
import { APPS, getApp } from "../core/registry";
import { SystemLogo } from "../icons/AppIcons";
import { useWM } from "../core/WindowManager";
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

// Real battery level where the browser exposes it.
function Battery() {
  const [level, setLevel] = useState(null);
  useEffect(() => {
    let batt;
    const update = () => setLevel(Math.round(batt.level * 100));
    navigator.getBattery?.().then((b) => {
      batt = b;
      update();
      b.addEventListener("levelchange", update);
    });
    return () => batt?.removeEventListener("levelchange", update);
  }, []);
  const pct = level ?? 100;
  return (
    <span className="mb-battery" aria-label={`Battery ${pct}%`}>
      <span className="mb-batt-pct">{pct}%</span>
      <span className="mb-batt">
        <span style={{ width: `${pct}%` }} />
      </span>
    </span>
  );
}

// A menu-bar button with a dropdown that closes on outside click.
function Menu({ label, bold, align = "left", children, ariaLabel, keepOpen }) {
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
        <div className={`mb-dropdown mb-dropdown--${align}`} role="menu" onClick={() => !keepOpen && setOpenMenu(false)}>
          {children}
        </div>
      )}
    </div>
  );
}

// One menu row: label on the left, shortcut on the right.
function Item({ children, kbd, onClick, disabled, checked }) {
  return (
    <button role="menuitem" className="mi" onClick={onClick} disabled={disabled || !onClick}>
      <span className="mi-check">{checked ? "✓" : ""}</span>
      <span className="mi-label">{children}</span>
      {kbd && <span className="mi-kbd">{kbd}</span>}
    </button>
  );
}

function ControlCentre() {
  const { theme, setAppearance } = useWM();
  const navigate = useNavigate();
  const [wifi, setWifi] = useState(true);
  const [bt, setBt] = useState(true);
  return (
    <div className="cc">
      <div className="cc-row">
        <div className="cc-block">
          <button className={`cc-tile${wifi ? " is-on" : ""}`} onClick={() => setWifi((v) => !v)}>
            <Wifi size={16} /> <span>Wi-Fi<small>{wifi ? "Abhyudai's Home" : "Off"}</small></span>
          </button>
          <button className={`cc-tile${bt ? " is-on" : ""}`} onClick={() => setBt((v) => !v)}>
            <Bluetooth size={16} /> <span>Bluetooth<small>{bt ? "On" : "Off"}</small></span>
          </button>
          <button className="cc-tile">
            <Cast size={16} /> <span>AirDrop<small>Contacts Only</small></span>
          </button>
        </div>
        <div className="cc-block">
          <button className="cc-tile cc-tile--tall" onClick={() => setAppearance(theme === "dark" ? "light" : "dark")}>
            {theme === "dark" ? <Moon size={16} /> : <Sun size={16} />}
            <span>
              {theme === "dark" ? "Dark" : "Light"} Mode<small>click to switch</small>
            </span>
          </button>
        </div>
      </div>
      <div className="cc-wide cc-slider">
        <span>Display</span>
        <input type="range" defaultValue={80} aria-label="Display brightness" />
      </div>
      <div className="cc-wide cc-slider">
        <span>Sound</span>
        <input type="range" defaultValue={60} aria-label="Volume" />
      </div>
      <button className="cc-link" onClick={() => navigate("/settings/appearance")}>
        Wallpaper & appearance…
      </button>
    </div>
  );
}

export default function MenuBar() {
  const { focusedId, wins, close, minimize, toggleMax, focus, setPower, setDialog, setSpotlight } = useWM();
  const navigate = useNavigate();
  const app = getApp(focusedId);
  const appName = app?.name || "Finder";
  const go = (path) => () => navigate(path);
  const openWins = APPS.filter((a) => wins[a.id]?.open);

  return (
    <nav className="menubar" aria-label="Menu bar">
      <div className="mb-left">
        <Menu label={<SystemLogo size={15} />} ariaLabel="System menu">
          <Item onClick={() => setDialog("about")}>About This Portfolio</Item>
          <hr />
          <Item onClick={go("/settings")}>System Settings…</Item>
          <Item>App Store…</Item>
          <hr />
          <Item onClick={go("/finder/recents")}>Recent Items</Item>
          <hr />
          <Item kbd="⌥⌘⎋" onClick={() => setDialog("forcequit")}>Force Quit…</Item>
          <hr />
          <Item onClick={() => setPower("sleep")}>Sleep</Item>
          <Item onClick={() => setPower("boot")}>Restart…</Item>
          <Item onClick={() => setPower("off")}>Shut Down…</Item>
          <hr />
          <Item kbd="⌃⌘Q" onClick={() => setPower("lock")}>Lock Screen</Item>
          <Item kbd="⇧⌘Q" onClick={() => setPower("lock")}>Log Out {profile.firstName}…</Item>
        </Menu>
        <Menu label={appName} bold>
          <Item onClick={() => setDialog("about")}>About {appName}</Item>
          <hr />
          <Item kbd="⌘," onClick={go("/settings")}>Settings…</Item>
          <hr />
          <Item kbd="⌘H" onClick={focusedId ? () => minimize(focusedId) : undefined}>Hide {appName}</Item>
          <hr />
          <Item kbd="⌘Q" onClick={focusedId ? () => close(focusedId) : undefined}>Quit {appName}</Item>
        </Menu>
        <Menu label="File">
          <Item kbd="⌘N" onClick={app ? go(app.prefix) : go("/finder/applications")}>New Window</Item>
          <Item kbd="⌘O" onClick={go(`/textedit/${encodeURIComponent("~/Desktop/read-me.txt")}`)}>Open read-me.txt</Item>
          <Item onClick={go("/preview")}>Open resume.pdf</Item>
          <hr />
          <Item kbd="⌘W" onClick={focusedId ? () => close(focusedId) : undefined}>Close Window</Item>
        </Menu>
        <Menu label="Edit">
          <Item kbd="⌘Z">Undo</Item>
          <Item kbd="⇧⌘Z">Redo</Item>
          <hr />
          <Item kbd="⌘X">Cut</Item>
          <Item kbd="⌘C">Copy</Item>
          <Item kbd="⌘V">Paste</Item>
          <Item kbd="⌘A">Select All</Item>
          <hr />
          <Item kbd="⌃⌘Space">Emoji & Symbols</Item>
        </Menu>
        <Menu label="View">
          <Item kbd="⌃⌘F" onClick={focusedId ? () => toggleMax(focusedId) : undefined}>Enter Full Screen</Item>
        </Menu>
        <Menu label="Window">
          <Item kbd="⌘M" onClick={focusedId ? () => minimize(focusedId) : undefined}>Minimize</Item>
          <Item onClick={focusedId ? () => toggleMax(focusedId) : undefined}>Zoom</Item>
          <hr />
          <Item onClick={openWins.length ? () => openWins.forEach((a) => focus(a.id)) : undefined}>Bring All to Front</Item>
          <hr />
          {openWins.map((a) => (
            <Item key={a.id} checked={a.id === focusedId} onClick={go(a.prefix)}>
              {a.title}
            </Item>
          ))}
        </Menu>
        <Menu label="Help">
          <Item onClick={() => setSpotlight(true)}>Search…</Item>
          <Item onClick={go("/terminal")}>Terminal help: type “help”</Item>
          <Item onClick={go("/claude")}>Ask Claude about {profile.firstName}</Item>
        </Menu>
      </div>
      <div className="mb-right">
        <Menu label={<Volume2 size={16} />} align="right" ariaLabel="Sound" keepOpen>
          <div className="cc">
            <div className="cc-wide cc-slider">
              <span>Sound</span>
              <input type="range" defaultValue={60} aria-label="Volume" />
            </div>
          </div>
        </Menu>
        <Menu label={<Cast size={15} />} align="right" ariaLabel="Screen Mirroring">
          <div className="mb-pop-note">Screen Mirroring<small>No devices found</small></div>
        </Menu>
        <Menu label={<Bluetooth size={15} />} align="right" ariaLabel="Bluetooth">
          <div className="mb-pop-note">Bluetooth<small>Mechanical keyboard · Connected</small></div>
        </Menu>
        <Battery />
        <Menu label={<Wifi size={16} />} align="right" ariaLabel="Wi-Fi">
          <div className="mb-pop-note">Wi-Fi<small>Abhyudai's Home · Connected</small></div>
        </Menu>
        <button className="mb-item" aria-label="Spotlight" onClick={() => setSpotlight(true)}>
          <Search size={14} />
        </button>
        <Menu label={<SlidersHorizontal size={14} />} align="right" ariaLabel="Control Centre" keepOpen>
          <ControlCentre />
        </Menu>
        <Clock />
      </div>
    </nav>
  );
}
