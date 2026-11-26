import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { APPS, AppTile } from "./apps";
import { useWM } from "./WindowManager";
import { GithubIcon, LinkedinIcon } from "../components/ui/BrandIcons";
import { profile } from "../data/site";

const BASE = 50;
const PEAK = 76;

function DockItem({ mouseX, label, running, onClick, href, children }) {
  const ref = useRef(null);
  const distance = useTransform(mouseX, (x) => {
    const r = ref.current?.getBoundingClientRect();
    return r ? x - (r.left + r.width / 2) : Infinity;
  });
  const sizeRaw = useTransform(distance, [-140, 0, 140], [BASE, PEAK, BASE]);
  const size = useSpring(sizeRaw, { stiffness: 400, damping: 28, mass: 0.2 });

  const inner = (
    <motion.span ref={ref} className="dock-icon" style={{ width: size, height: size }}>
      {children}
    </motion.span>
  );

  return (
    <li className="dock-item">
      <span className="dock-tip">{label}</span>
      {href ? (
        <a href={href} target="_blank" rel="noreferrer" aria-label={label}>
          {inner}
        </a>
      ) : (
        <button onClick={onClick} aria-label={label}>
          {inner}
        </button>
      )}
      <span className={`dock-dot${running ? " is-on" : ""}`} aria-hidden="true" />
    </li>
  );
}

export default function Dock() {
  const { wins, open, focus } = useWM();
  const mouseX = useMotionValue(Infinity);

  const launch = (id) => {
    const w = wins[id];
    if (w?.open && !w.minimized) focus(id);
    else open(id);
  };

  return (
    <nav className="dock-wrap" aria-label="Dock">
      <ul
        className="dock"
        onMouseMove={(e) => mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
      >
        {APPS.map((app) => (
          <DockItem
            key={app.id}
            mouseX={mouseX}
            label={app.name}
            running={!!wins[app.id]?.open}
            onClick={() => launch(app.id)}
          >
            <AppTile app={app} size="100%" />
          </DockItem>
        ))}
        <li className="dock-sep" aria-hidden="true" />
        <DockItem mouseX={mouseX} label="GitHub" href={profile.github}>
          <span className="app-tile brand-tile" style={{ background: "#0d1117", width: "100%", height: "100%" }}>
            <GithubIcon className="brand-svg" />
          </span>
        </DockItem>
        <DockItem mouseX={mouseX} label="LinkedIn" href={profile.linkedin}>
          <span className="app-tile brand-tile" style={{ background: "#0a66c2", width: "100%", height: "100%" }}>
            <LinkedinIcon className="brand-svg" />
          </span>
        </DockItem>
      </ul>
    </nav>
  );
}
