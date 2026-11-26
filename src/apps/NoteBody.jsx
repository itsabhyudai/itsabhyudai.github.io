import { ArrowUpRightIcon } from "@heroicons/react/20/solid";

// Renders a note's blocks (see src/data/notes.js). Shared by the desktop
// Notes app and the mobile Notes view.
export default function NoteBody({ note }) {
  return (
    <article className="note-body">
      <h1 className="note-title">
        <note.Icon className="hi note-title-icon" aria-hidden="true" /> {note.title}
      </h1>
      {note.blocks.map((b, i) => {
        switch (b.type) {
          case "h":
            return <h2 key={i}>{b.text}</h2>;
          case "p":
            return <p key={i}>{b.text}</p>;
          case "list":
            return (
              <ul key={i}>
                {b.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            );
          case "tags":
            return (
              <div key={i} className="note-tags">
                {b.items.map((t) => (
                  <span key={t} className="note-tag">
                    {t}
                  </span>
                ))}
              </div>
            );
          case "links":
            return (
              <div key={i} className="note-links">
                {b.items.map((l) => (
                  <a key={l.label} href={l.href} target={l.href.startsWith("mailto:") ? undefined : "_blank"} rel="noreferrer">
                    {l.label} <ArrowUpRightIcon className="hi hi-sm" aria-hidden="true" />
                  </a>
                ))}
              </div>
            );
          case "entry":
            return (
              <section key={i} className="note-entry">
                <h2>
                  {b.href ? (
                    <a href={b.href} target="_blank" rel="noreferrer">
                      {b.title} <ArrowUpRightIcon className="hi hi-sm" aria-hidden="true" />
                    </a>
                  ) : (
                    b.title
                  )}
                </h2>
                {b.meta && <p className="note-meta">{b.meta}</p>}
                {b.text && <p>{b.text}</p>}
                {b.items?.length > 0 && (
                  <ul>
                    {b.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                )}
                {b.tags?.length > 0 && (
                  <div className="note-tags">
                    {b.tags.map((t) => (
                      <span key={t} className="note-tag">
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </section>
            );
          default:
            return null;
        }
      })}
    </article>
  );
}
