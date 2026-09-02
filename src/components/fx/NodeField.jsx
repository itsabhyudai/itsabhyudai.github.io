import { useEffect, useRef } from "react";

// A living vector space. Nodes drift on their own; the ones near the pointer
// lean toward it and light their edges, like attention weights concentrating.
// Pure canvas, no deps. Honours prefers-reduced-motion (renders one still frame)
// and sleeps when off-screen or the tab is hidden.
export default function NodeField({ density = 0.00013, className }) {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let nodes = [];
    let raf = 0;
    let running = true;
    const pointer = { x: -9999, y: -9999, active: false };

    const palette = () => {
      const s = getComputedStyle(document.documentElement);
      return {
        line: s.getPropertyValue("--nf-line").trim() || "rgba(40,45,60,0.16)",
        dot: s.getPropertyValue("--nf-dot").trim() || "rgba(40,45,60,0.5)",
        hot: s.getPropertyValue("--nf-hot").trim() || "#2a24ea",
      };
    };
    let colors = palette();

    const build = () => {
      const rect = wrap.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const target = Math.round(width * height * density);
      const count = Math.max(24, Math.min(target, 120));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: Math.random() * 1.4 + 0.8,
      }));
    };

    const LINK = 132;
    const PULL = 128;

    const frame = () => {
      ctx.clearRect(0, 0, width, height);

      for (const n of nodes) {
        if (!reduced) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;
          n.x = Math.max(0, Math.min(width, n.x));
          n.y = Math.max(0, Math.min(height, n.y));

          if (pointer.active) {
            const dx = pointer.x - n.x;
            const dy = pointer.y - n.y;
            const d = Math.hypot(dx, dy);
            if (d < PULL && d > 0.01) {
              const f = (1 - d / PULL) * 0.5;
              n.x += (dx / d) * f;
              n.y += (dy / d) * f;
            }
          }
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d > LINK) continue;
          const mx = (a.x + b.x) / 2;
          const my = (a.y + b.y) / 2;
          const near = pointer.active
            ? Math.max(0, 1 - Math.hypot(pointer.x - mx, pointer.y - my) / 150)
            : 0;
          const base = (1 - d / LINK) * 0.72;
          ctx.strokeStyle = near > 0.05 ? colors.hot : colors.line;
          ctx.globalAlpha = Math.min(1, base + near * 0.7);
          ctx.lineWidth = near > 0.05 ? 1 : 0.6;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;

      for (const n of nodes) {
        const near = pointer.active
          ? Math.max(0, 1 - Math.hypot(pointer.x - n.x, pointer.y - n.y) / 150)
          : 0;
        ctx.beginPath();
        ctx.fillStyle = near > 0.15 ? colors.hot : colors.dot;
        ctx.globalAlpha = 0.55 + near * 0.45;
        ctx.arc(n.x, n.y, n.r + near * 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (running && !reduced) raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (raf || reduced) return;
      running = true;
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const onMove = (e) => {
      const rect = wrap.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    };

    build();
    frame();

    const ro = new ResizeObserver(() => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      build();
      if (reduced) frame();
    });
    ro.observe(wrap);

    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? start() : stop()),
      { threshold: 0 }
    );
    io.observe(wrap);

    const onVis = () => (document.hidden ? stop() : start());
    const mo = new MutationObserver(() => {
      colors = palette();
      if (reduced) frame();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVis);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [density]);

  return (
    <div ref={wrapRef} className={className} aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
