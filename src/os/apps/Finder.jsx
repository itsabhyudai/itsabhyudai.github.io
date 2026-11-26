import { useState } from "react";
import { Briefcase, ChevronLeft, Folder, FolderGit2 } from "lucide-react";
import { experience, projects } from "../../data/site";

const SECTIONS = {
  projects: {
    label: "Projects",
    Icon: FolderGit2,
    items: projects.map((p) => ({
      id: p.slug,
      name: p.title,
      sub: p.subtitle,
      text: p.description,
      points: p.highlights,
      tags: p.techStack,
      href: p.href,
    })),
  },
  experience: {
    label: "Experience",
    Icon: Briefcase,
    items: experience.map((r) => ({
      id: r.id,
      name: r.company,
      sub: `${r.title} · ${r.duration}`,
      text: r.summary,
      points: r.highlights,
      tags: r.stack,
    })),
  },
};

export default function Finder() {
  const [section, setSection] = useState("projects");
  const [selected, setSelected] = useState(null);
  const current = SECTIONS[section];
  const item = current.items.find((i) => i.id === selected);

  return (
    <div className="finder">
      <aside className="finder-side">
        <div className="finder-group">Favourites</div>
        {Object.entries(SECTIONS).map(([key, s]) => (
          <button
            key={key}
            className={`finder-link${section === key ? " is-active" : ""}`}
            onClick={() => {
              setSection(key);
              setSelected(null);
            }}
          >
            <s.Icon size={15} aria-hidden="true" /> {s.label}
          </button>
        ))}
      </aside>
      <div className="finder-main">
        <div className="finder-path">
          {item ? (
            <button className="finder-back" onClick={() => setSelected(null)}>
              <ChevronLeft size={15} aria-hidden="true" /> {current.label}
            </button>
          ) : (
            <span>{current.label}</span>
          )}
          {item && <span className="finder-crumb">/ {item.name}</span>}
        </div>

        {item ? (
          <div className="finder-detail">
            <h2>{item.name}</h2>
            <p className="note-meta">{item.sub}</p>
            {item.text && <p>{item.text}</p>}
            {item.points?.length > 0 && (
              <ul>
                {item.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            )}
            <div className="note-tags">
              {item.tags.map((t) => (
                <span key={t} className="note-tag">
                  {t}
                </span>
              ))}
            </div>
            {item.href && (
              <a className="btn" href={item.href} target="_blank" rel="noreferrer">
                Open on GitHub ↗
              </a>
            )}
          </div>
        ) : (
          <div className="finder-grid">
            {current.items.map((i) => (
              <button key={i.id} className="finder-tile" onClick={() => setSelected(i.id)}>
                <Folder className="finder-folder" aria-hidden="true" />
                <span className="finder-name">{i.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
