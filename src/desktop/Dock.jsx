import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { AppTile, DOCK, TRASH, getApp } from "../core/registry";
import { useWM } from "../core/WindowManager";
import { threads } from "../data/messages";

const BASE = 50;
const PEAK = 76;

function DockItem({ mouseX, label, running, badge, onClick, children }) {
  const ref = useRef(null);
  const distance = useTransform(mouseX, (x) => {
    const r = ref.current?.getBoundingClientRect();
    return r ? x - (r.left + r.width / 2) : Infinity;
  });
  const sizeRaw = useTransform(distance, [-140, 0, 140], [BASE, PEAK, BASE]);
  const size = useSpring(sizeRaw, { stiffness: 400, damping: 28, mass: 0.2 });

  return (
    <li className="dock-item">
      <span className="dock-tip">{label}</span>
      <button onClick={onClick} aria-label={label}>
        <motion.span ref={ref} className="dock-icon" style={{ width: size, height: size }}>
          {children}
          {badge ? <span className="dock-badge">{badge}</span> : null}
        </motion.span>
      </button>
      <span className={`dock-dot${running ? " is-on" : ""}`} aria-hidden="true" />
    </li>
  );
}

export default function Dock() {
  const { wins, open, focus, setFinderLoc } = useWM();
  const navigate = useNavigate();
  const mouseX = useMotionValue(Infinity);

  const launch = (id) => {
    const w = wins[id];
    if (w?.open && !w.minimized) return focus(id);
    // A fresh Finder window starts in Applications.
    if (id === "finder" && !w?.open) setFinderLoc("applications");
    open(id);
  };

  return (
    <nav className="dock-wrap" aria-label="Dock">
      <ul className="dock" onMouseMove={(e) => mouseX.set(e.clientX)} onMouseLeave={() => mouseX.set(Infinity)}>
        {DOCK.map((id) => {
          const app = getApp(id);
          return (
            <DockItem
              key={id}
              mouseX={mouseX}
              label={app.name}
              running={!!wins[id]?.open}
              badge={id === "messages" && !wins.messages?.seen ? threads.length : null}
              onClick={() => launch(id)}
            >
              <AppTile app={app} size="100%" />
            </DockItem>
          );
        })}
        <li className="dock-sep" aria-hidden="true" />
        <DockItem mouseX={mouseX} label="Bin" onClick={() => navigate("/finder/bin")}>
          <AppTile app={TRASH} size="100%" />
        </DockItem>
      </ul>
    </nav>
  );
}
