import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import { findNote, noteGroups, notes, noteText } from "../../data/notes";
import { useWM } from "../WindowManager";
import NoteBody from "../NoteBody";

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
      <aside className="notes-side">
        <label className="notes-search">
          <Search size={14} aria-hidden="true" />
          <input
            type="search"
            placeholder="Search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search notes"
          />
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
                      <span aria-hidden="true">{n.emoji}</span> {n.title}
                    </span>
                    <span className="notes-item-preview">{n.preview}</span>
                  </button>
                ))}
              </div>
            );
          })}
          {!visible.length && <p className="notes-empty">No results</p>}
        </div>
      </aside>
      <div className="notes-main">
        <NoteBody note={active} />
      </div>
    </div>
  );
}
