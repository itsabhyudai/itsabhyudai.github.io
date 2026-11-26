import { useEffect, useRef, useState } from "react";
import { ArrowUp, ChevronLeft, ChevronRight, Search } from "lucide-react";
import { autoReply, threads } from "../../data/messages";

// iPhone Messages: conversation list → thread.
export default function IosMessages() {
  const [openId, setOpenId] = useState(null);
  const [extra, setExtra] = useState({});
  const [draft, setDraft] = useState("");
  const endRef = useRef(null);
  const thread = threads.find((t) => t.id === openId);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [openId, extra]);

  const send = (e) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    const id = openId;
    setDraft("");
    setExtra((x) => ({ ...x, [id]: [...(x[id] || []), { me: true, text }] }));
    setTimeout(() => setExtra((x) => ({ ...x, [id]: [...(x[id] || []), { me: false, text: autoReply }] })), 900);
  };

  if (thread) {
    const messages = [...thread.messages, ...(extra[thread.id] || [])];
    return (
      <div className="ios-view">
        <header className="ios-nav ios-nav--msg">
          <button className="ios-back" onClick={() => setOpenId(null)}>
            <ChevronLeft size={24} />
          </button>
          <div className="ios-msg-head">
            <span className="msg-avatar">{thread.initials}</span>
            <small>{thread.name}</small>
          </div>
          <span style={{ width: 30 }} />
        </header>
        <div className="ios-scroll ios-thread">
          {messages.map((m, i) => (
            <div key={i} className={`bubble ${m.me ? "bubble--me" : "bubble--them"}`}>
              {m.text}
            </div>
          ))}
          <div ref={endRef} />
        </div>
        <form className="ios-compose" onSubmit={send}>
          <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="iMessage" aria-label="Type a message" />
          <button type="submit" disabled={!draft.trim()} aria-label="Send">
            <ArrowUp size={16} />
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="ios-view">
      <header className="ios-largetitle">
        <h1>Messages</h1>
        <label className="ios-search">
          <Search size={15} />
          <input type="search" placeholder="Search" aria-label="Search messages" />
        </label>
      </header>
      <div className="ios-scroll ios-msg-list">
        {threads.map((t) => {
          const last = [...t.messages, ...(extra[t.id] || [])].slice(-1)[0].text;
          return (
            <button key={t.id} className="ios-msg-row" onClick={() => setOpenId(t.id)}>
              <span className="msg-avatar msg-avatar--lg">{t.initials}</span>
              <span className="ios-row-text">
                <span className="ios-msg-top">
                  <strong>{t.name}</strong>
                  <small>
                    {t.time} <ChevronRight size={14} />
                  </small>
                </span>
                <span>{last}</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
