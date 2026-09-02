import { useEffect, useRef, useState } from "react";

const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Content lifts and fades in the first time it enters the viewport. CSS does
// the animating (see `.reveal` in index.css); without JS the content is just
// visible, so nothing is ever hidden by a broken script.
export default function Reveal({ children, as: Tag = "div", delay = 0, className }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(prefersReduced);

  useEffect(() => {
    if (shown) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [shown]);

  return (
    <Tag
      ref={ref}
      className={["reveal", shown ? "is-in" : "", className].filter(Boolean).join(" ")}
      style={{ "--reveal-delay": `${delay}s` }}
    >
      {children}
    </Tag>
  );
}
