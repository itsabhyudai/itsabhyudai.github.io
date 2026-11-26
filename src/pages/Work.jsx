import { projects } from "../data/site";
import DecodeText from "../components/fx/DecodeText";
import Reveal from "../components/fx/Reveal";

export default function Work() {
  return (
    <main className="page-main">
      <header className="page-header">
        <h1 className="page-title">
          <DecodeText text="Work" perChar={55} />
        </h1>
        <p className="page-lede">
          A document intelligence platform, a voice-based vocabulary coach, and
          a recommender with real evaluation numbers behind it. Code and READMEs
          for each are on GitHub.
        </p>
      </header>

      <div className="deployed-grid deployed-grid--all">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 3) * 0.06}>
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
                  open source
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
    </main>
  );
}
