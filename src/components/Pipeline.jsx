import { useRef } from "react";
import { motion, useInView, useScroll, useSpring, useReducedMotion } from "framer-motion";
import { pipeline } from "../data/pipeline";

function Stage({ stage }) {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.55, margin: "-10% 0px -10% 0px" });

  return (
    <article ref={ref} className={`pl-stage${inView ? " is-active" : ""}`}>
      <div className="pl-marker" aria-hidden="true">
        <span className="pl-dot" />
        <span className="pl-index">{stage.index}</span>
      </div>
      <div className="pl-body">
        <h3>
          <span className="pl-name">{stage.name}</span>
          <span className="pl-verb">{stage.verb}</span>
        </h3>
        <p>{stage.body}</p>
        <div className="pl-tags">
          {stage.tags.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function Pipeline() {
  const trackRef = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 70%", "end 60%"],
  });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <section className="pipeline" aria-labelledby="pipeline-heading">
      <div className="pipeline-head">
        <span className="kicker">The pipeline</span>
        <h2 id="pipeline-heading">
          Everything I build moves data from raw input to something a person
          relies on. Five stages.
        </h2>
      </div>

      <div className="pl-track" ref={trackRef}>
        <div className="pl-rail" aria-hidden="true">
          <motion.div
            className="pl-rail-fill"
            style={{ scaleY: reduced ? 1 : fill }}
          />
        </div>
        {pipeline.map((stage) => (
          <Stage key={stage.id} stage={stage} />
        ))}
      </div>
    </section>
  );
}
