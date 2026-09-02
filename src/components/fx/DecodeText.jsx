import { useEffect, useRef, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>=+*#@%";
const rnd = () => GLYPHS[(Math.random() * GLYPHS.length) | 0];
const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Renders text as if it were streaming out of a decoder: characters scramble
// through random glyphs, then lock left-to-right. Fires once, when scrolled
// into view. Collapses to plain text under prefers-reduced-motion.
export default function DecodeText({
  text,
  as: Tag = "span",
  className,
  perChar = 45,
  startDelay = 0,
}) {
  const ref = useRef(null);
  const [done, setDone] = useState(prefersReduced);
  const [display, setDisplay] = useState(() =>
    prefersReduced() ? text : text.replace(/\S/g, rnd)
  );

  useEffect(() => {
    if (done) return;
    const node = ref.current;
    if (!node) return;

    let raf = 0;
    let startTs = 0;
    let alive = true;
    const len = text.length;

    const tick = (ts) => {
      if (!alive) return;
      if (!startTs) startTs = ts;
      const elapsed = ts - startTs - startDelay;
      if (elapsed < 0) {
        raf = requestAnimationFrame(tick);
        return;
      }
      const locked = Math.floor(elapsed / perChar);
      if (locked >= len) {
        setDisplay(text);
        setDone(true);
        return;
      }
      let out = "";
      for (let i = 0; i < len; i++) {
        const ch = text[i];
        out += ch === " " || ch === "\n" || i < locked ? ch : rnd();
      }
      setDisplay(out);
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          io.disconnect();
          raf = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.2 }
    );
    io.observe(node);

    return () => {
      alive = false;
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [text, perChar, startDelay, done]);

  return (
    <Tag
      ref={ref}
      className={["dc", className].filter(Boolean).join(" ")}
      data-decoding={done ? "done" : "run"}
    >
      <span className="dc-real" aria-hidden="true">
        {text}
      </span>
      <span className="dc-anim" aria-hidden="true">
        {display}
      </span>
      <span className="sr-only">{text}</span>
    </Tag>
  );
}
