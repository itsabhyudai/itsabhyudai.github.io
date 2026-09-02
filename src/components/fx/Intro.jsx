import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { profile } from "../../data/site";

const LOG = [
  "load  weights ................ ok",
  "warm  vector index .......... ok",
  "route model ................. openrouter",
  "stream response ............. •",
];

const SEEN_KEY = "intro-seen-v1";

export default function Intro() {
  const reduced = useReducedMotion();
  const [show, setShow] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      return sessionStorage.getItem(SEEN_KEY) !== "1";
    } catch {
      return true;
    }
  });
  const [progress, setProgress] = useState(0);
  const [lines, setLines] = useState(0);
  const timers = useRef([]);

  const dismiss = useCallback(() => {
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* ignore */
    }
    setShow(false);
  }, []);

  useEffect(() => {
    if (!show) return;
    document.body.style.overflow = "hidden";

    if (reduced) {
      const t = window.setTimeout(dismiss, 350);
      timers.current.push(t);
      return () => {
        clearTimeout(t);
        document.body.style.overflow = "";
      };
    }

    LOG.forEach((_, i) => {
      timers.current.push(window.setTimeout(() => setLines(i + 1), 180 + i * 190));
    });

    let p = 0;
    const iv = window.setInterval(() => {
      p = Math.min(100, p + Math.random() * 16 + 6);
      setProgress(p);
      if (p >= 100) window.clearInterval(iv);
    }, 90);
    timers.current.push(iv);

    const done = window.setTimeout(dismiss, 1850);
    timers.current.push(done);

    const onKey = () => dismiss();
    window.addEventListener("keydown", onKey);

    return () => {
      timers.current.forEach((t) => {
        clearTimeout(t);
        clearInterval(t);
      });
      timers.current = [];
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [show, reduced, dismiss]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="intro"
          role="dialog"
          aria-label="Loading"
          onClick={dismiss}
          initial={{ opacity: 1 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.7, ease: [0.7, 0, 0.2, 1] }}
        >
          <div className="intro-inner">
            <div className="intro-name" aria-hidden="true">
              {profile.name}
            </div>
            <pre className="intro-log" aria-hidden="true">
              {LOG.slice(0, lines).map((l) => (
                <span key={l}>{l}</span>
              ))}
            </pre>
            <div className="intro-bar" aria-hidden="true">
              <span style={{ width: `${progress}%` }} />
            </div>
            <button type="button" className="intro-skip" onClick={dismiss}>
              skip
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
