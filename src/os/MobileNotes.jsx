import { ChevronLeft, ChevronRight, FileText, Mail } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { noteGroups, notes } from "../data/notes";
import { profile } from "../data/site";
import { GithubIcon, LinkedinIcon } from "../components/ui/BrandIcons";
import NoteBody from "./NoteBody";

// Phones get an iPhone-style Notes app instead of the desktop.
export default function MobileNotes() {
  const { pathname } = useLocation();
  const slug = pathname.startsWith("/notes/") ? pathname.split("/")[2] : null;
  const note = notes.find((n) => n.slug === slug);

  return (
    <div className="m-notes">
      {note ? (
        <>
          <header className="m-bar">
            <Link to="/" className="m-back">
              <ChevronLeft size={22} aria-hidden="true" /> Notes
            </Link>
          </header>
          <div className="m-note">
            <NoteBody note={note} />
          </div>
        </>
      ) : (
        <>
          <header className="m-head">
            <h1>Notes</h1>
            <p>
              {profile.name} · {profile.role}
            </p>
          </header>
          <div className="m-list">
            {noteGroups.map((g) => (
              <section key={g}>
                <div className="m-group">{g}</div>
                <div className="m-card">
                  {notes
                    .filter((n) => n.group === g)
                    .map((n) => (
                      <Link key={n.slug} to={`/notes/${n.slug}`} className="m-item">
                        <span className="m-item-text">
                          <span className="m-item-title">
                            <span aria-hidden="true">{n.emoji}</span> {n.title}
                          </span>
                          <span className="m-item-preview">{n.preview}</span>
                        </span>
                        <ChevronRight size={18} aria-hidden="true" className="m-chev" />
                      </Link>
                    ))}
                </div>
              </section>
            ))}
          </div>
        </>
      )}
      <nav className="m-dock" aria-label="Quick links">
        <a href={profile.resume} target="_blank" rel="noreferrer" aria-label="Resume">
          <FileText size={22} aria-hidden="true" />
        </a>
        <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
          <GithubIcon className="m-dock-svg" />
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
          <LinkedinIcon className="m-dock-svg" />
        </a>
        <a href={`mailto:${profile.email}`} aria-label="Email">
          <Mail size={22} aria-hidden="true" />
        </a>
      </nav>
    </div>
  );
}
