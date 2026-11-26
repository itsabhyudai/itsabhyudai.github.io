import { ChevronLeft, ChevronRight, Search, SquarePen } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { noteDate, noteGroups, notes, noteText } from "../data/notes";
import NoteBody from "../apps/NoteBody";

const shortDate = new Intl.DateTimeFormat("en-US", { month: "numeric", day: "numeric", year: "2-digit" });

// iPhone Notes: folder list → note.
export default function IosNotes() {
  const { pathname } = useLocation();
  const slug = pathname.startsWith("/notes/") ? pathname.split("/")[2] : null;
  const note = notes.find((n) => n.slug === slug);
  const [q, setQ] = useState("");
  const visible = q.trim()
    ? notes.filter((n) => `${n.title} ${noteText(n)}`.toLowerCase().includes(q.trim().toLowerCase()))
    : notes;

  if (note) {
    return (
      <div className="ios-view">
        <header className="ios-nav">
          <Link to="/notes" className="ios-back ios-back--notes">
            <ChevronLeft size={24} /> Notes
          </Link>
        </header>
        <div className="ios-scroll ios-note">
          <NoteBody note={note} />
        </div>
      </div>
    );
  }

  return (
    <div className="ios-view">
      <header className="ios-largetitle">
        <h1>Notes</h1>
        <label className="ios-search">
          <Search size={15} />
          <input type="search" placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search notes" />
        </label>
      </header>
      <div className="ios-scroll">
        {noteGroups.map((g) => {
          const items = visible.filter((n) => n.group === g);
          if (!items.length) return null;
          return (
            <section key={g}>
              <div className="ios-section-title">{g}</div>
              <div className="ios-card">
                {items.map((n) => (
                  <Link key={n.slug} to={`/notes/${n.slug}`} className="ios-row">
                    <span className="ios-row-text">
                      <strong>
                        <n.Icon className="hi" aria-hidden="true" /> {n.title}
                      </strong>
                      <span>
                        <b>{shortDate.format(noteDate(n))}</b> {n.preview}
                      </span>
                    </span>
                    <ChevronRight size={18} className="ios-chev" />
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>
      <footer className="ios-toolbar">
        <span>{notes.length} Notes</span>
        <SquarePen size={20} className="ios-accent-notes" />
      </footer>
    </div>
  );
}
