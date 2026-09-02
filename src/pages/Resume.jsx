import { education, experience, profile, skillGroups } from "../data/site";
import DecodeText from "../components/fx/DecodeText";

// "Aug 2026 — Present" -> ["Aug 2026", "Present"]
function splitRange(duration) {
  const parts = duration.split(/\s*[—–-]\s*/);
  return parts.length === 2 ? parts : [duration, null];
}

export default function Resume() {
  return (
    <main className="page-main">
      <header className="page-header">
        <h1 className="page-title">
          <DecodeText text="Resume" perChar={55} />
        </h1>
        <p className="page-lede">
          {profile.role} building RAG pipelines, local LLM inference, and medical
          imaging models — plus the FastAPI and React surfaces that carry them to
          production.
        </p>
        <div className="hero-cta" style={{ marginTop: "1.5rem" }}>
          <a className="button" href={profile.resume} target="_blank" rel="noreferrer">
            Download PDF
          </a>
        </div>
      </header>

      <div className="stack">
        <section>
          <h2 className="section-label">Experience</h2>
          <div className="experience-spine">
            {experience.map((role) => {
              const [start, end] = splitRange(role.duration);
              const isPresent = end === "Present";

              return (
                <article
                  key={role.id}
                  className={`jobs-container${role.current ? " jobs-container--current" : ""}`}
                >
                  <span className="job-marker" aria-hidden="true" />

                  <p className="daterange">
                    <time>{start}</time>
                    {end ? (
                      <>
                        <span className="daterange-sep">–</span>
                        <span className="sr-only">to</span>
                        {isPresent ? (
                          <span className="daterange-present">Present</span>
                        ) : (
                          <time>{end}</time>
                        )}
                      </>
                    ) : null}
                  </p>

                  <div className="job-body">
                    <header>
                      <h3>
                        {role.company}
                        <span className="job-position">{role.title}</span>
                      </h3>
                    </header>

                    <p className="job-summary">{role.summary}</p>

                    <ul className="points">
                      {role.highlights.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>

                    <div className="tag-row">
                      {role.stack.map((tech) => (
                        <span key={tech} className="tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section>
          <h2 className="section-label">Education</h2>
          <article className="degree-container">
            <div className="degree">{education.degree}</div>
            <div className="school">{education.school}</div>
            <p className="daterange" style={{ paddingTop: 0 }}>
              <time>{education.dates}</time>
              <span className="daterange-sep">·</span>
              <span>CGPA {education.gpa}</span>
            </p>
          </article>
        </section>

        <section>
          <h2 className="section-label">Skills</h2>
          <div className="skill-groups">
            {Object.entries(skillGroups).map(([group, items]) => (
              <div key={group}>
                <div className="skill-group-name">{group}</div>
                <div className="tag-row" style={{ marginTop: 0 }}>
                  {items.map((skill) => (
                    <span key={skill.name} className="tag">
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
