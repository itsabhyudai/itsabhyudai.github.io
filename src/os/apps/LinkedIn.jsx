import { ExternalLink, MapPin } from "lucide-react";
import { certifications, education, experience, profile, skillGroups } from "../../data/site";
import { LinkedinIcon } from "../../components/ui/BrandIcons";

const HEADLINE = "AI Engineer @ Technosys | Generative AI, LLM Apps, RAG & AI Agents | Backend Engineering";

// A LinkedIn-style profile card built from site.js, linking to the real profile.
export default function LinkedIn() {
  const topSkills = ["Generative AI", "Large Language Models (LLM)", "Retrieval-Augmented Generation (RAG)", "AI Agents", "Python"];
  return (
    <div className="li">
      <div className="li-top">
        <LinkedinIcon className="li-logo" />
        <a className="li-view" href={profile.linkedin} target="_blank" rel="noreferrer">
          View profile <ExternalLink size={12} />
        </a>
      </div>
      <div className="li-scroll">
        <section className="li-card">
          <div className="li-banner">
            <span>LLM apps · RAG · AI agents</span>
          </div>
          <div className="li-head">
            <img className="li-avatar" src={profile.avatar} alt={profile.name} />
            <h2>
              {profile.name} <span className="li-pron">He/Him</span>
            </h2>
            <p className="li-headline">{HEADLINE}</p>
            <p className="li-loc">
              <MapPin size={12} /> {profile.location} · <a href={profile.linkedin} target="_blank" rel="noreferrer">Contact info</a>
            </p>
            <p className="li-conn">500+ connections</p>
            <div className="li-actions">
              <a className="li-btn li-btn--primary" href={profile.linkedin} target="_blank" rel="noreferrer">
                Open on LinkedIn
              </a>
              <a className="li-btn" href={`mailto:${profile.email}`}>
                Message
              </a>
            </div>
            <div className="li-orgs">
              <span>Technosys IT Management</span>
              <span>{education.school}</span>
            </div>
          </div>
        </section>

        <section className="li-card li-pad">
          <h3>About</h3>
          <p>{profile.bio}</p>
          <div className="li-topskills">
            <strong>Top skills</strong>
            <span>{topSkills.join(" • ")}</span>
          </div>
        </section>

        <section className="li-card li-pad">
          <h3>Experience</h3>
          {experience.map((r) => (
            <div key={r.id} className="li-exp">
              <div className="li-exp-logo">{r.company[0]}</div>
              <div>
                <strong>{r.title}</strong>
                <span>{r.company}</span>
                <small>{r.duration}</small>
                <ul>
                  {r.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </section>

        <section className="li-card li-pad">
          <h3>Licenses & certifications</h3>
          {certifications.map((c) => (
            <div key={c.title} className="li-exp">
              <div className="li-exp-logo">{c.issuer[0]}</div>
              <div>
                <strong>{c.title}</strong>
                <span>{c.issuer}</span>
                <small>Issued {c.date}</small>
              </div>
            </div>
          ))}
        </section>

        <section className="li-card li-pad">
          <h3>Skills</h3>
          <div className="note-tags">
            {Object.values(skillGroups)
              .flat()
              .slice(0, 18)
              .map((s) => (
                <span key={s.name} className="note-tag">
                  {s.name}
                </span>
              ))}
          </div>
        </section>
      </div>
    </div>
  );
}
