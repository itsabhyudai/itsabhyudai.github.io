import { projects } from "../data/site";

export default function Work() {
  return (
    <main className="page-main">
      <header className="page-header">
        <h1 className="page-title">Work</h1>
        <p className="page-lede">
          A document intelligence platform, an AI website builder, and a
          recommender with numbers behind it. Each one runs end to end.
        </p>
      </header>

      <div className="work-list">
        {projects.map((project) => (
          <a
            key={project.slug}
            className="work-item"
            href={project.href}
            target="_blank"
            rel="noreferrer"
          >
            <span className="home-writing-meta">
              {project.year} · {project.subtitle}
            </span>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="tag-row">
              {project.techStack.map((tech) => (
                <span key={tech} className="tag">
                  {tech}
                </span>
              ))}
            </div>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        ))}
      </div>
    </main>
  );
}
