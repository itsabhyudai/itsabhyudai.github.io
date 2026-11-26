import { useEffect, useRef, useState } from "react";
import { ArrowUp, Asterisk, MessageSquare, PanelLeft, Plus, Search } from "lucide-react";
import { answerFor, suggestions } from "../../data/claude";
import { profile } from "../../data/site";

// A Claude-style chat with pre-written answers (see src/data/claude.js).
// Nothing is sent anywhere; replies "stream" in word by word for effect.
export default function Claude() {
  const [chats, setChats] = useState([]); // [{ q, a, shown }]
  const [input, setInput] = useState("");
  const [sideOpen, setSideOpen] = useState(true);
  const endRef = useRef(null);
  const timer = useRef(null);
  const typing = chats.length > 0 && chats[chats.length - 1].shown < chats[chats.length - 1].a.length;

  useEffect(() => () => clearInterval(timer.current), []);
  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [chats]);

  const ask = (q) => {
    const question = q.trim();
    if (!question || typing) return;
    const a = answerFor(question);
    setChats((c) => [...c, { q: question, a, shown: 0 }]);
    setInput("");
    clearInterval(timer.current);
    timer.current = setInterval(() => {
      setChats((c) => {
        const last = c[c.length - 1];
        if (!last || last.shown >= last.a.length) {
          clearInterval(timer.current);
          return c;
        }
        const nextSpace = last.a.indexOf(" ", last.shown + 1);
        const shown = nextSpace === -1 ? last.a.length : nextSpace;
        return [...c.slice(0, -1), { ...last, shown }];
      });
    }, 28);
  };

  return (
    <div className="claude">
      {sideOpen && (
        <aside className="claude-side">
          <button className="claude-side-btn claude-new" onClick={() => setChats([])}>
            <Plus size={15} /> New chat
          </button>
          <button className="claude-side-btn">
            <Search size={15} /> Search chats
          </button>
          <div className="claude-side-label">Recents</div>
          {chats.map((c, i) => (
            <div key={i} className="claude-side-item">
              <MessageSquare size={13} /> {c.q}
            </div>
          ))}
          <div className="claude-user">
            <img src={profile.avatar} alt="" />
            <span>
              {profile.name}
              <small>Free plan</small>
            </span>
          </div>
        </aside>
      )}
      <section className="claude-main">
        <div className="claude-top">
          <button onClick={() => setSideOpen((v) => !v)} aria-label="Toggle sidebar">
            <PanelLeft size={16} />
          </button>
          <span className="claude-model">Claude · about {profile.firstName}</span>
        </div>

        <div className="claude-scroll">
          {chats.length === 0 ? (
            <div className="claude-hello">
              <Asterisk className="claude-spark" />
              <h2>How can I help you today?</h2>
              <p>Ask me anything about {profile.firstName}&rsquo;s work.</p>
            </div>
          ) : (
            <div className="claude-thread">
              {chats.map((c, i) => (
                <div key={i}>
                  <div className="claude-q">{c.q}</div>
                  <div className="claude-a">
                    <Asterisk className="claude-a-icon" />
                    <p>
                      {c.a.slice(0, c.shown)}
                      {c.shown < c.a.length && <span className="claude-caret" />}
                    </p>
                  </div>
                </div>
              ))}
              <div ref={endRef} />
            </div>
          )}
        </div>

        <div className="claude-compose">
          {chats.length === 0 && (
            <div className="claude-chips">
              {suggestions.map((s) => (
                <button key={s} onClick={() => ask(s)}>
                  {s}
                </button>
              ))}
            </div>
          )}
          <form
            className="claude-box"
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`Ask about ${profile.firstName}…`}
              aria-label="Message Claude"
            />
            <button type="submit" disabled={!input.trim() || typing} aria-label="Send">
              <ArrowUp size={16} />
            </button>
          </form>
          <p className="claude-note">
            Claude-style demo with answers pre-written by {profile.firstName}. Not affiliated with Anthropic.
          </p>
        </div>
      </section>
    </div>
  );
}
