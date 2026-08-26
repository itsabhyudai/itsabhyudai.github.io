import { Link } from "react-router-dom";
import { profile, projects } from "../data/site";

const latest = projects.filter((project) => project.featured).slice(0, 3);
const [primary, secondary] = latest;

export default function Home() {
  return (
    <main className="page-main page-main--hero">
      <section className="hero">
        <div className="hero-grid">
          <div className="hero-primary">
            <h1 className="hero-title">
              <span className="hero-name">{profile.name}</span>
            </h1>

            <p className="hero-tagline">
              I'm an {profile.role} at {profile.company}, working on{" "}
              <a
                className="hero-highlight"
                href={primary.href}
                target="_blank"
                rel="noreferrer"
              >
                {primary.title}
              </a>{" "}
              and{" "}
              <a
                className="hero-highlight"
                href={secondary.href}
                target="_blank"
                rel="noreferrer"
              >
                {secondary.title}
              </a>
              . I build RAG pipelines and local LLM inference, and train medical
              imaging models that reach real diagnostic workflows.
            </p>

            <div className="hero-cta">
              <Link to="/about" className="button">
                About Me
              </Link>
              <Link to="/resume" className="quiet-link">
                View Resume
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div className="hero-portrait">
            <img src={profile.avatar} alt={profile.name} />
          </div>
        </div>
        <div className="hero-bg" aria-hidden="true" />
      </section>

      <section className="home-writing">
        <div className="home-writing-header">
          <div>
            <span className="home-section-kicker">Recent signal</span>
            <h2>Latest work</h2>
          </div>
          <Link to="/work" className="home-writing-all">
            View all
          </Link>
        </div>

        <div className="home-writing-list">
          {latest.map((project) => (
            <a
              key={project.slug}
              className="home-writing-item"
              href={project.href}
              target="_blank"
              rel="noreferrer"
            >
              <span className="home-writing-meta">
                {project.year} · {project.techStack[0]}
              </span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
