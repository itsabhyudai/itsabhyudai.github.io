import { Link } from "react-router-dom";
import { experience, profile, projects } from "../data/site";
import { metrics } from "../data/pipeline";
import Pipeline from "../components/Pipeline";
import NodeField from "../components/fx/NodeField";
import DecodeText from "../components/fx/DecodeText";
import Counter from "../components/fx/Counter";
import Reveal from "../components/fx/Reveal";

const featured = projects.filter((p) => p.featured).slice(0, 3);
const [primary, secondary] = featured;
const beliefs = [
  {
    k: "Generative AI",
    v: "RAG pipelines, local inference with llama.cpp, multi-model routing through OpenRouter. The model is one component.",
  },
  {
    k: "Applied ML",
    v: "Medical imaging at scale — evaluated honestly, wired into a workflow a clinician can actually use.",
  },
  {
    k: "Full-stack delivery",
    v: "FastAPI and Node services behind React interfaces, so the model reaches the person who needs it.",
  },
];

export default function Home() {
  return (
    <main className="page-main page-main--flow">
      <section className="hero-x">
        <NodeField className="hero-x-field" density={0.0002} />
        <div className="hero-x-inner">
          <div className="hero-x-status">
            <span className="pulse" aria-hidden="true" />
            Currently — prompt-to-website generation @ {profile.company}
          </div>

          <h1 className="hero-x-name">
            <DecodeText text="Abhyudai" perChar={95} />
            <DecodeText text="Shrivastava" perChar={95} startDelay={520} />
          </h1>

          <p className="hero-x-tagline">
            I&rsquo;m an {profile.role} building{" "}
            <a className="hero-highlight" href={primary.href} target="_blank" rel="noreferrer">
              {primary.title}
            </a>{" "}
            and{" "}
            <a className="hero-highlight" href={secondary.href} target="_blank" rel="noreferrer">
              {secondary.title}
            </a>
            . RAG systems, local LLM inference, and medical imaging models that
            reach real diagnostic workflows.
          </p>

          <div className="hero-x-cta">
            <Link to="/work" className="button">
              See the work
            </Link>
            <a className="button button-secondary" href={profile.resume} target="_blank" rel="noreferrer">
              Resume ↗
            </a>
          </div>
        </div>

        <div className="hero-x-scroll" aria-hidden="true">
          <span>scroll</span>
          <span className="hero-x-scroll-line" />
        </div>
      </section>

      <Pipeline />

      <section className="metrics" aria-labelledby="metrics-heading">
        <Reveal className="metrics-head">
          <span className="kicker">Receipts</span>
          <h2 id="metrics-heading">Numbers from work that shipped.</h2>
        </Reveal>
        <div className="metrics-grid">
          {metrics.map((m, i) => (
            <Reveal key={m.label} className="metric" delay={i * 0.06}>
              <div className="metric-value">
                <Counter
                  value={m.value}
                  decimals={m.decimals || 0}
                  compact={m.format === "compact"}
                  prefix={m.prefix || ""}
                  suffix={m.suffix || ""}
                />
              </div>
              <div className="metric-label">{m.label}</div>
              <div className="metric-sub">{m.sub}</div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="deployed" aria-labelledby="deployed-heading">
        <Reveal className="deployed-head">
          <span className="kicker">Deployed</span>
          <h2 id="deployed-heading">
            <DecodeText text="Things that run end to end" perChar={34} />
          </h2>
          <Link to="/work" className="deployed-all">
            Full index →
          </Link>
        </Reveal>

        <div className="deployed-grid">
          {featured.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.07}>
              <a
                className="model-card"
                href={p.href}
                target="_blank"
                rel="noreferrer"
                style={{ "--accent": p.accent }}
              >
                <div className="model-card-top">
                  <span className="model-status">
                    <span className="pulse" aria-hidden="true" />
                    live
                  </span>
                  <span className="model-year">{p.year}</span>
                </div>
                <h3>{p.title}</h3>
                <p className="model-sub">{p.subtitle}</p>
                <p className="model-desc">{p.description}</p>
                <div className="tag-row">
                  {p.techStack.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
                <span className="model-open">open repo ↗</span>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="beliefs" aria-labelledby="beliefs-heading">
        <Reveal className="beliefs-head">
          <span className="kicker">Point of view</span>
          <h2 id="beliefs-heading">
            The unglamorous half of AI work is the half that matters. A demo is
            easy; a system someone depends on is not.
          </h2>
        </Reveal>
        <div className="beliefs-grid">
          {beliefs.map((b, i) => (
            <Reveal key={b.k} className="belief" delay={i * 0.06}>
              <span className="belief-k">{b.k}</span>
              <p>{b.v}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="xp" aria-labelledby="xp-heading">
        <Reveal className="xp-head">
          <span className="kicker">Track record</span>
          <h2 id="xp-heading">Where I&rsquo;ve done it</h2>
          <Link to="/resume" className="deployed-all">
            Full resume →
          </Link>
        </Reveal>
        <div className="xp-list">
          {experience.map((role, i) => (
            <Reveal key={role.id} className="xp-row" delay={i * 0.04}>
              <span className="xp-date">{role.duration}</span>
              <span className="xp-role">
                <strong>{role.company}</strong>
                <span>{role.title}</span>
              </span>
              <span className="xp-note">{role.summary}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="outro">
        <Reveal>
          <h2>
            <DecodeText text="Let's build something that ships." perChar={30} />
          </h2>
          <p>
            Open to AI/ML engineering roles and interesting collaborations —
            based in {profile.location}, open to relocation.
          </p>
          <div className="hero-x-cta">
            <a className="button" href={`mailto:${profile.email}`}>
              Email me
            </a>
            <Link to="/contact" className="button button-secondary">
              All channels
            </Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
