/* eslint-disable react-refresh/only-export-components */
import { useMemo, useRef, useState } from "react";
import { Search } from "lucide-react";
import { DocumentTextIcon, EnvelopeIcon } from "@heroicons/react/24/outline";
import { getApp } from "../core/registry";
import { FilesIcon } from "../icons/AppIcons";
import { GithubIcon, LinkedinIcon } from "../icons/BrandIcons";
import { notes } from "../data/notes";
import { profile } from "../data/site";

export const PAGE1 = ["linkedin", "photos", "music", "finder", "terminal", "settings"];
export const DOCK = ["messages", "claude", "notes", "mail"];
const LABELS = { finder: "Files", preview: "Resume", settings: "Settings" };
// Phone-only icons where the iPhone app looks different from the Mac one.
const GLYPHS = { finder: FilesIcon };
const LIBRARY = [
  { name: "Productivity", apps: ["notes", "finder", "mail"] },
  { name: "Social", apps: ["messages", "linkedin"] },
  { name: "Creativity", apps: ["photos", "music"] },
  { name: "Utilities", apps: ["terminal", "settings", "claude"] },
];

export const labelFor = (id) => LABELS[id] || getApp(id).name;
// The app as the phone shows it (phone icon where one exists).
export const phoneApp = (id) => {
  const app = getApp(id);
  return GLYPHS[id] ? { ...app, Glyph: GLYPHS[id] } : app;
};

function AppIcon({ id, onOpen, size = 60, showLabel = true }) {
  const { Glyph } = phoneApp(id);
  return (
    <button className="ios-icon" data-app={id} onClick={(e) => onOpen(id, e.currentTarget)} aria-label={labelFor(id)}>
      <span className="ios-icon-art" style={{ width: size, height: size }}>
        <Glyph />
        {id === "messages" && <span className="ios-badge">6</span>}
      </span>
      {showLabel && <span className="ios-icon-label">{labelFor(id)}</span>}
    </button>
  );
}

function ClockWidget({ now }) {
  const h = now.getHours() % 12;
  const m = now.getMinutes();
  const s = now.getSeconds();
  return (
    <div className="wdg wdg-clock" aria-label="Clock">
      <svg viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="46" fill="#fff" />
        {Array.from({ length: 12 }).map((_, i) => {
          const a = ((i + 1) * 30 * Math.PI) / 180;
          return (
            <text key={i} x={50 + 36 * Math.sin(a)} y={53.5 - 36 * Math.cos(a)} textAnchor="middle" fontSize="10" fontWeight="600" fill="#1c1c1e">
              {i + 1}
            </text>
          );
        })}
        <line x1="50" y1="50" x2="50" y2="28" stroke="#1c1c1e" strokeWidth="3.5" strokeLinecap="round" transform={`rotate(${h * 30 + m * 0.5} 50 50)`} />
        <line x1="50" y1="50" x2="50" y2="16" stroke="#1c1c1e" strokeWidth="2.5" strokeLinecap="round" transform={`rotate(${m * 6} 50 50)`} />
        <line x1="50" y1="58" x2="50" y2="14" stroke="#ff9500" strokeWidth="1.2" transform={`rotate(${s * 6} 50 50)`} />
        <circle cx="50" cy="50" r="2.6" fill="#ff9500" />
      </svg>
    </div>
  );
}

function CalendarWidget({ now }) {
  return (
    <div className="wdg wdg-cal" aria-label="Calendar">
      <span className="wdg-cal-day">{now.toLocaleDateString("en-GB", { weekday: "long" }).toUpperCase()}</span>
      <span className="wdg-cal-date">{now.getDate()}</span>
      <span className="wdg-cal-event">
        <i />
        Shipping GenAI apps
      </span>
      <span className="wdg-cal-sub">All day</span>
    </div>
  );
}

function ProfileWidget({ onOpen }) {
  return (
    <button className="wdg wdg-wide wdg-profile" onClick={() => onOpen("notes")} aria-label="About me">
      <img src={profile.avatar} alt="" />
      <span className="wdg-profile-text">
        <small>NOW BUILDING</small>
        <strong>{profile.name}</strong>
        <span>{profile.role}</span>
        <span className="wdg-tags">
          Generative AI · LLMs
          <br />
          RAG · AI Agents
        </span>
      </span>
    </button>
  );
}

function LinksWidget({ onOpen }) {
  return (
    <div className="wdg wdg-wide wdg-links">
      <small>FIND ME</small>
      <div className="wdg-links-row">
        <a href={profile.github} target="_blank" rel="noreferrer">
          <GithubIcon className="wdg-ico" /> GitHub
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">
          <LinkedinIcon className="wdg-ico" /> LinkedIn
        </a>
        <button onClick={() => onOpen("mail")}>
          <EnvelopeIcon className="wdg-ico" aria-hidden="true" /> Email
        </button>
        <button onClick={() => onOpen("preview")}>
          <DocumentTextIcon className="wdg-ico" aria-hidden="true" /> Resume
        </button>
      </div>
    </div>
  );
}

function AppLibrary({ onOpen }) {
  return (
    <div className="ios-library">
      <div className="ios-library-search">
        <Search size={15} /> App Library
      </div>
      <div className="ios-library-grid">
        {LIBRARY.map((g) => (
          <div key={g.name} className="ios-folder">
            <div className="ios-folder-box">
              {g.apps.slice(0, 4).map((id) => (
                <AppIcon key={id} id={id} onOpen={onOpen} size={40} showLabel={false} />
              ))}
            </div>
            <span className="ios-icon-label">{g.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Spotlight({ onOpen, onClose }) {
  const [q, setQ] = useState("");
  const query = q.trim().toLowerCase();
  const apps = [...PAGE1, ...DOCK].filter((id) => !query || labelFor(id).toLowerCase().includes(query));
  const noteHits = query ? notes.filter((n) => n.title.includes(query)) : [];
  return (
    <div className="ios-spotlight" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="ios-spot-bar">
        <label className="ios-search">
          <Search size={15} />
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" aria-label="Spotlight search" />
        </label>
        <button className="ios-spot-cancel" onClick={onClose}>
          Cancel
        </button>
      </div>
      <div className="ios-spot-body">
        <div className="ios-spot-title">{query ? "Top Hits" : "Siri Suggestions"}</div>
        <div className="ios-spot-apps">
          {apps.slice(0, 8).map((id) => (
            <AppIcon key={id} id={id} onOpen={onOpen} size={54} />
          ))}
        </div>
        {noteHits.length > 0 && (
          <>
            <div className="ios-spot-title">Notes</div>
            <div className="ios-card">
              {noteHits.map((n) => (
                <button key={n.slug} className="ios-row" onClick={() => onOpen("notes", null, `/notes/${n.slug}`)}>
                  <span className="ios-row-text">
                    <strong>
                      <n.Icon className="hi" aria-hidden="true" /> {n.title}
                    </strong>
                    <span>{n.preview}</span>
                  </span>
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// Three swipeable pages (scroll-snap) + dots + Search pill + dock.
// A downward swipe on the pages opens Spotlight.
export default function HomeScreen({ now, onOpen, onSpotlight }) {
  const scroller = useRef(null);
  const [page, setPage] = useState(0);
  const drag = useRef(null);

  const onScroll = () => {
    const el = scroller.current;
    setPage(Math.round(el.scrollLeft / el.clientWidth));
  };
  const goPage = (i) => scroller.current.scrollTo({ left: i * scroller.current.clientWidth, behavior: "smooth" });

  const handlers = useMemo(
    () => ({
      onPointerDown: (e) => (drag.current = { x: e.clientX, y: e.clientY }),
      onPointerMove: (e) => {
        if (!drag.current) return;
        const dy = e.clientY - drag.current.y;
        const dx = Math.abs(e.clientX - drag.current.x);
        if (dy > 60 && dx < 40) {
          drag.current = null;
          onSpotlight();
        }
      },
      onPointerUp: () => (drag.current = null),
      onPointerCancel: () => (drag.current = null),
    }),
    [onSpotlight]
  );

  return (
    <>
      <div className="ios-pages" ref={scroller} onScroll={onScroll} {...handlers}>
        <section className="ios-pg">
          <div className="ios-grid">
            <ClockWidget now={now} />
            <CalendarWidget now={now} />
            {PAGE1.map((id) => (
              <AppIcon key={id} id={id} onOpen={onOpen} />
            ))}
          </div>
        </section>
        <section className="ios-pg">
          <div className="ios-grid">
            <ProfileWidget onOpen={onOpen} />
            <LinksWidget onOpen={onOpen} />
          </div>
        </section>
        <section className="ios-pg">
          <AppLibrary onOpen={onOpen} />
        </section>
      </div>
      <div className="ios-search-pill-row">
        {page < 2 ? (
          <button className="ios-search-pill" onClick={onSpotlight}>
            <Search size={13} /> Search
          </button>
        ) : (
          <span className="ios-search-pill ios-search-pill--ghost" />
        )}
        <div className="ios-dots">
          {[0, 1, 2].map((i) => (
            <button key={i} className={page === i ? "is-on" : ""} onClick={() => goPage(i)} aria-label={`Page ${i + 1}`} />
          ))}
        </div>
      </div>
      <nav className="ios-dock" aria-label="Dock">
        {DOCK.map((id) => (
          <AppIcon key={id} id={id} onOpen={onOpen} showLabel={false} />
        ))}
      </nav>
    </>
  );
}
