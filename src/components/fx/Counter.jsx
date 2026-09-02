import { useEffect, useRef, useState } from "react";

const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function format(n, { decimals = 0, compact = false }) {
  if (compact && n >= 1000) {
    if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(n % 1_000_000 ? 1 : 0)}M`;
    return `${Math.round(n / 1000)}K`;
  }
  return n.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

// Counts up from zero to `value` when scrolled into view.
export default function Counter({
  value,
  decimals = 0,
  compact = false,
  prefix = "",
  suffix = "",
  duration = 1400,
  className,
}) {
  const ref = useRef(null);
  const [n, setN] = useState(() => (prefersReduced() ? value : 0));

  useEffect(() => {
    if (prefersReduced()) return;
    const node = ref.current;
    if (!node) return;

    let raf = 0;
    let start = 0;
    let fired = false;
    const tick = (now) => {
      if (!start) start = now;
      const p = Math.min(1, (now - start) / duration);
      setN(value * easeOut(p));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !fired) {
          fired = true;
          raf = requestAnimationFrame(tick);
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(node);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {format(n, { decimals, compact })}
      {suffix}
    </span>
  );
}
