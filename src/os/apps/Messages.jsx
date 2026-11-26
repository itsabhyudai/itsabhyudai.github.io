import { useEffect, useRef, useState } from "react";
import { Search, SquarePen } from "lucide-react";
import { autoReply, threads } from "../../data/messages";

// iMessage-style app with fictional conversations (src/data/messages.js).
export default function Messages() {
  const [activeId, setActiveId] = useState(threads[0].id);
  const [extra, setExtra] = useState({}); // messages typed by the visitor, per thread
  const [draft, setDraft] = useState("");
  const [query, setQuery] = useState("");
  const endRef = useRef(null);
  const active = threads.find((t) => t.id === activeId);
  const messages = [...active.messages, ...(extra[activeId] || [])];
  const pinned = threads.filter((t) => t.pinned);
  const list = threads.filter((t) => !t.pinned && t.name.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [activeId, extra]);

  const send = (e) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setDraft("");
    const id = activeId;
    setExtra((x) => ({ ...x, [id]: [...(x[id] || []), { me: true, text, visitor: true }] }));
    setTimeout(
      () => setExtra((x) => ({ ...x, [id]: [...(x[id] || []), { me: false, text: autoReply }] })),
      900
    );
  };

  const last = (t) => [...t.messages, ...(extra[t.id] || [])].slice(-1)[0].text;

  return (
    <div className="msg">
      <aside className="msg-side">
        <div className="msg-side-top">
          <label className="notes-search">
            <Search size={13} aria-hidden="true" />
            <input type="search" placeholder="Search" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search messages" />
          </label>
          <SquarePen size={16} className="msg-compose" aria-hidden="true" />
        </div>
        <div className="msg-pinned">
          {pinned.map((t) => (
            <button key={t.id} className={`msg-pin${t.id === activeId ? " is-active" : ""}`} onClick={() => setActiveId(t.id)}>
              <span className="msg-avatar msg-avatar--lg">{t.initials}</span>
              <span className="msg-pin-name">{t.name}</span>
            </button>
          ))}
        </div>
        <div className="msg-list">
          {list.map((t) => (
            <button key={t.id} className={`msg-item${t.id === activeId ? " is-active" : ""}`} onClick={() => setActiveId(t.id)}>
              <span className="msg-avatar">{t.initials}</span>
              <span className="msg-item-text">
                <span className="msg-item-head">
                  <strong>{t.name}</strong>
                  <small>{t.time}</small>
                </span>
                <span className="msg-item-prev">{last(t)}</span>
              </span>
            </button>
          ))}
        </div>
      </aside>
      <section className="msg-main">
        <div className="msg-to">
          To: <strong>{active.name}</strong>
        </div>
        <div className="msg-thread">
          {messages.map((m, i) => (
            <div key={i} className={`bubble ${m.me ? "bubble--me" : "bubble--them"}`}>
              {m.text}
            </div>
          ))}
          <div ref={endRef} />
        </div>
        <form className="msg-compose-bar" onSubmit={send}>
          <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="iMessage" aria-label="Type a message" />
        </form>
      </section>
    </div>
  );
}
