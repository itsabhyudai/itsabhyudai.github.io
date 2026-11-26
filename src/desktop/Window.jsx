import { useState } from "react";
import { motion, useDragControls } from "framer-motion";
import { useWM } from "../core/WindowManager";

const MENU_H = 28;
const DOCK_SPACE = 92;
const MIN_W = 360;
const MIN_H = 240;

// Initial frame for a window: preferred size, shrunk to fit, placed at the
// app's offset (a fraction of the free desktop area).
function initialFrame(app) {
  const vw = window.innerWidth;
  const vh = window.innerHeight - MENU_H - DOCK_SPACE;
  const w = Math.min(app.size.w, vw - 32);
  const h = Math.min(app.size.h, vh - 16);
  const x = Math.max(16, Math.min(vw * app.offset.x, vw - w - 16));
  const y = Math.max(8, Math.min(vh * app.offset.y, vh - h - 8));
  return { x, y, w, h };
}

export default function Window({ app, constraintsRef }) {
  const { wins, focusedId, focus, close, minimize, toggleMax } = useWM();
  const state = wins[app.id];
  const controls = useDragControls();
  const [frame, setFrame] = useState(() => initialFrame(app));
  const isFocused = focusedId === app.id;
  const { Component } = app;

  // Bottom-right resize handle.
  const startResize = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const sx = e.clientX;
    const sy = e.clientY;
    const { w, h } = frame;
    const move = (ev) =>
      setFrame((f) => ({ ...f, w: Math.max(MIN_W, w + ev.clientX - sx), h: Math.max(MIN_H, h + ev.clientY - sy) }));
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  const style = {
    ...(state.maximized
      ? { left: 0, top: 0, width: "100%", height: `calc(100% - ${DOCK_SPACE}px)`, x: 0, y: 0 }
      : { left: frame.x, top: frame.y, width: frame.w, height: frame.h }),
    zIndex: state.z,
    pointerEvents: state.minimized ? "none" : "auto",
  };

  return (
    <motion.section
      role="dialog"
      aria-label={app.name}
      className={`window win-${app.id}${app.unified ? " is-unified" : ""}${isFocused ? " is-focused" : ""}${state.maximized ? " is-max" : ""}`}
      style={style}
      drag={!state.maximized}
      dragControls={controls}
      dragListener={false}
      dragMomentum={false}
      dragConstraints={constraintsRef}
      dragElastic={0}
      onPointerDown={() => focus(app.id)}
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: state.minimized ? 0 : 1, scale: state.minimized ? 0.3 : 1 }}
      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.15 } }}
      transition={{ type: "spring", stiffness: 420, damping: 34 }}
    >
      <header
        className="window-bar"
        onPointerDown={(e) => !state.maximized && controls.start(e)}
        onDoubleClick={() => toggleMax(app.id)}
      >
        <div className="traffic" onPointerDown={(e) => e.stopPropagation()}>
          <button className="tl tl-close" aria-label="Close window" onClick={() => close(app.id)} />
          <button className="tl tl-min" aria-label="Minimize window" onClick={() => minimize(app.id)} />
          <button className="tl tl-max" aria-label="Maximize window" onClick={() => toggleMax(app.id)} />
        </div>
        <span className="window-title">{app.title}</span>
      </header>
      <div className="window-body">
        <Component />
      </div>
      {!state.maximized && <span className="resize-handle" onPointerDown={startResize} aria-hidden="true" />}
    </motion.section>
  );
}
