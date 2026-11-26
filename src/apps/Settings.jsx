import { useState } from "react";
import { useLocation } from "react-router-dom";
import { Bluetooth, ChevronRight, HardDrive, Info, Palette, RefreshCw, Settings as Gear, Wifi } from "lucide-react";
import { useWM } from "../core/WindowManager";
import { wallpapers } from "../core/wallpapers";
import { profile } from "../data/site";

const PANES = [
  { id: "wifi", label: "Wi-Fi", Icon: Wifi, color: "#0a84ff" },
  { id: "bluetooth", label: "Bluetooth", Icon: Bluetooth, color: "#0a84ff" },
  { id: "general", label: "General", Icon: Gear, color: "#8e8e93" },
  { id: "appearance", label: "Appearance", Icon: Palette, color: "#1c1c1e" },
];

function Toggle({ on, onChange, label }) {
  return (
    <button className={`toggle${on ? " is-on" : ""}`} onClick={() => onChange(!on)} role="switch" aria-checked={on} aria-label={label}>
      <span />
    </button>
  );
}

export default function Settings() {
  const { appearance, setAppearance, wallpaper, setWallpaper } = useWM();
  // Opens on General; a link like #/settings/appearance opens that pane instead.
  const { pathname } = useLocation();
  const linked = PANES.find((p) => pathname === `/settings/${p.id}`)?.id;
  const [pane, setPane] = useState(linked || "general");
  const [sub, setSub] = useState(null);
  const [wifi, setWifi] = useState(true);
  const [bt, setBt] = useState(true);
  const current = PANES.find((p) => p.id === pane);

  // Follow a new pane link while the window is already open.
  const [lastLinked, setLastLinked] = useState(linked);
  if (linked !== lastLinked) {
    setLastLinked(linked);
    if (linked) {
      setPane(linked);
      setSub(null);
    }
  }

  return (
    <div className="settings">
      <aside className="settings-side">
        <div className="settings-user">
          <img src={profile.avatar} alt="" />
          <span>
            {profile.name}
            <small>Portfolio Account</small>
          </span>
        </div>
        {PANES.map((p) => (
          <button
            key={p.id}
            className={`settings-link${pane === p.id ? " is-active" : ""}`}
            onClick={() => {
              setPane(p.id);
              setSub(null);
            }}
          >
            <span className="settings-ico" style={{ background: p.color }}>
              <p.Icon size={13} />
            </span>
            {p.label}
          </button>
        ))}
      </aside>
      <section className="settings-main">
        <h2>{sub === "about" ? "About" : sub === "update" ? "Software Update" : sub === "storage" ? "Storage" : current.label}</h2>

        {pane === "wifi" && (
          <div className="settings-group">
            <div className="settings-row">
              <span>Wi-Fi</span>
              <Toggle on={wifi} onChange={setWifi} label="Wi-Fi" />
            </div>
            {wifi && (
              <div className="settings-row">
                <span>Abhyudai's Home</span>
                <small>Connected</small>
              </div>
            )}
          </div>
        )}

        {pane === "bluetooth" && (
          <div className="settings-group">
            <div className="settings-row">
              <span>Bluetooth</span>
              <Toggle on={bt} onChange={setBt} label="Bluetooth" />
            </div>
            {bt && (
              <div className="settings-row">
                <span>Mechanical keyboard</span>
                <small>Connected</small>
              </div>
            )}
          </div>
        )}

        {pane === "general" && !sub && (
          <div className="settings-group">
            {[
              ["about", "About", Info],
              ["update", "Software Update", RefreshCw],
              ["storage", "Storage", HardDrive],
            ].map(([id, label, Icon]) => (
              <button key={id} className="settings-row settings-row--link" onClick={() => setSub(id)}>
                <span>
                  <Icon size={14} /> {label}
                </span>
                <ChevronRight size={14} />
              </button>
            ))}
          </div>
        )}

        {pane === "general" && sub === "about" && (
          <div className="settings-about">
            <img src={profile.avatar} alt="" />
            <h3>{profile.name}</h3>
            <p>{profile.role} @ {profile.company}</p>
            <div className="settings-group">
              {[
                ["Chip", "Curiosity M-series"],
                ["Memory", "Remembers every bug, eventually"],
                ["Focus", "LLM apps · RAG · AI agents"],
                ["Built with", "React · Vite · Framer Motion"],
                ["Contact", profile.email],
              ].map(([k, v]) => (
                <div key={k} className="settings-row">
                  <span>{k}</span>
                  <small>{v}</small>
                </div>
              ))}
            </div>
          </div>
        )}

        {pane === "general" && sub === "update" && (
          <div className="settings-group">
            <div className="settings-row">
              <span>PortfolioOS is up to date</span>
              <small>next update: Agents + MCP projects</small>
            </div>
          </div>
        )}

        {pane === "general" && sub === "storage" && (
          <div className="settings-group settings-storage">
            <div className="storage-bar">
              <span style={{ width: "46%", background: "#0a84ff" }} title="LLM experiments" />
              <span style={{ width: "22%", background: "#ff9f0a" }} title="Side projects" />
              <span style={{ width: "12%", background: "#30d158" }} title="Coffee" />
            </div>
            <small>LLM experiments · side projects · coffee</small>
          </div>
        )}

        {pane === "appearance" && (
          <>
            <div className="settings-label">Appearance</div>
            <div className="appearance-row">
              {["auto", "light", "dark"].map((a) => (
                <button key={a} className={`appearance-opt${appearance === a ? " is-on" : ""}`} onClick={() => setAppearance(a)}>
                  <span className={`appearance-swatch swatch-${a}`} />
                  {a[0].toUpperCase() + a.slice(1)}
                </button>
              ))}
            </div>
            <div className="settings-label">Wallpaper</div>
            <div className="wallpaper-grid">
              {wallpapers.map((w) => (
                <button key={w.id} className={`wallpaper-opt${wallpaper === w.id ? " is-on" : ""}`} onClick={() => setWallpaper(w.id)}>
                  <span className="wallpaper-swatch" style={{ background: w.css }} />
                  {w.name}
                </button>
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
