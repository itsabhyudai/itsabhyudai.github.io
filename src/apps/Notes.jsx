import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ListChecks, Lock, Search, Share, SquarePen, Table2, Type } from "lucide-react";
import { findNote, noteDate, noteGroups, notes, noteText } from "../data/notes";
import { useWM } from "../core/WindowManager";
import NoteBody from "./NoteBody";

const shortDate = new Intl.DateTimeFormat("en-US", { month: "numeric", day: "numeric", year: "2-digit" });
const dayFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" });
const timeFmt = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" });
const longDate = (d) => `${dayFmt.format(d)} at ${timeFmt.format(d)}`;

export default function Notes() {
  const { noteSlug } = useWM();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const active = findNote(noteSlug);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return notes;
    return notes.filter((n) => `${n.title} ${noteText(n)}`.toLowerCase().includes(q));
  }, [query]);

  return (
    <div className="notes">
      <aside className="notes-side app-side">
        <label className="notes-search">
          <Search size={14} aria-hidden="true" />
          <input type="search" placeholder="Search" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search notes" />
        </label>
        <div className="notes-list">
          {noteGroups.map((g) => {
            const items = visible.filter((n) => n.group === g);
            if (!items.length) return null;
            return (
              <div key={g}>
                <div className="notes-group">{g}</div>
                {items.map((n) => (
                  <button
                    key={n.slug}
                    className={`notes-item${n.slug === active.slug ? " is-active" : ""}`}
                    onClick={() => navigate(`/notes/${n.slug}`)}
                  >
                    <span className="notes-item-title">
                      <n.Icon className="hi" aria-hidden="true" /> {n.title}
                    </span>
                    <span className="notes-item-preview">
                      <span className="notes-item-date">{shortDate.format(noteDate(n))}</span> {n.preview}
                    </span>
                  </button>
                ))}
              </div>
            );
          })}
          {!visible.length && <p className="notes-empty">No results</p>}
        </div>
      </aside>
      <div className="notes-main app-main">
        <div className="win-toolbar notes-toolbar">
          <span className="tb-spacer" />
          <button aria-label="Format" className="tb-btn"><Type size={16} /></button>
          <button aria-label="Checklist" className="tb-btn"><ListChecks size={16} /></button>
          <button aria-label="Table" className="tb-btn"><Table2 size={16} /></button>
          <button aria-label="Lock note" className="tb-btn"><Lock size={15} /></button>
          <button aria-label="Share" className="tb-btn"><Share size={15} /></button>
          <button aria-label="New note" className="tb-btn" onClick={() => navigate("/notes/about-me")}><SquarePen size={16} /></button>
        </div>
        <div className="notes-scroll">
          <p className="notes-date">{longDate(noteDate(active))}</p>
          <NoteBody note={active} />
        </div>
      </div>
    </div>
  );
}
