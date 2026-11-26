import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight, Clock, Download, FileText, Folder, FolderClosed, Image, PanelLeft, Search, Trash2 } from "lucide-react";
import { entriesAt } from "../data/fs";

// The side panel. Same places as the Mac Finder minus Applications and Desktop.
const SIDE = [
  {
    group: "Favourites",
    items: [
      { loc: "recents", label: "Recents", Icon: Clock },
      { loc: "Documents", label: "Documents", Icon: FolderClosed },
      { loc: "Downloads", label: "Downloads", Icon: Download },
      { loc: "Pictures", label: "Pictures", Icon: Image },
    ],
  },
  { group: "Locations", items: [{ loc: "bin", label: "Recently Deleted", Icon: Trash2 }] },
];
const LABELS = Object.fromEntries(SIDE.flatMap((g) => g.items).map((i) => [i.loc, i.label]));
const labelFor = (loc) => LABELS[loc] || loc.split("/").pop();

function subtitle(entry) {
  if (entry.node.type === "dir") {
    const n = Object.keys(entry.node.children).length;
    return `${n} item${n === 1 ? "" : "s"}`;
  }
  return entry.node.kind === "pdf" ? "PDF document" : "Text document";
}

// iPhone Files: a slide-in side panel of locations, and a list for each folder.
// Opening the app at #/finder shows the panel; #/finder/<location> shows that folder.
export default function IosFiles() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [panel, setPanel] = useState(pathname === "/finder");
  const [q, setQ] = useState("");

  // Location from the URL; places the phone doesn't show fall back to Recents.
  const fromUrl = decodeURIComponent(pathname.slice("/finder/".length));
  const loc = !fromUrl || /^(applications|Desktop)(\/|$)/.test(fromUrl) ? "recents" : fromUrl;
  const parent = loc.includes("/") ? loc.split("/").slice(0, -1).join("/") : null;
  const query = q.trim().toLowerCase();
  const entries = entriesAt(loc).filter((e) => !query || e.name.toLowerCase().includes(query));

  const go = (next) => {
    setQ("");
    setPanel(false);
    navigate(`/finder/${next}`);
  };
  const openEntry = (e) => {
    if (e.node.type === "dir") return go(e.loc);
    if (e.node.kind === "pdf") return navigate("/preview");
    navigate(`/textedit/${encodeURIComponent(e.path)}`);
  };

  return (
    <div className="ios-view ios-files">
      <header className="ios-nav">
        {parent ? (
          <button className="ios-back" onClick={() => go(parent)}>
            <ChevronLeft size={24} /> {labelFor(parent)}
          </button>
        ) : (
          <button className="ios-back" onClick={() => setPanel(true)} aria-label="Show locations">
            <PanelLeft size={21} />
            <span className="ios-files-browse">Browse</span>
          </button>
        )}
      </header>
      <header className="ios-largetitle">
        <h1>{labelFor(loc)}</h1>
        <label className="ios-search">
          <Search size={15} />
          <input type="search" placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search files" />
        </label>
      </header>

      <div className="ios-scroll">
        {entries.length === 0 ? (
          <p className="ios-files-empty">
            {query ? "No results" : loc === "Pictures" ? "Photos live in the Photos app." : "This folder is empty."}
          </p>
        ) : (
          <div className="ios-card">
            {entries.map((e) => (
              <button key={e.name} className="ios-row ios-files-row" onClick={() => openEntry(e)}>
                {e.node.type === "dir" ? (
                  <Folder className="ios-files-ico is-dir" fill="currentColor" strokeWidth={1.2} aria-hidden="true" />
                ) : (
                  <FileText className={`ios-files-ico is-${e.node.kind}`} strokeWidth={1.5} aria-hidden="true" />
                )}
                <span className="ios-row-text">
                  <strong>{e.name}</strong>
                  <span>{subtitle(e)}</span>
                </span>
                {e.node.type === "dir" && <ChevronRight size={18} className="ios-chev" />}
              </button>
            ))}
          </div>
        )}
      </div>
      <footer className="ios-toolbar">
        <span>
          {entries.length} item{entries.length === 1 ? "" : "s"}
        </span>
      </footer>

      <AnimatePresence>
        {panel && (
          <motion.div
            key="scrim"
            className="ios-files-scrim"
            onClick={() => setPanel(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        )}
        {panel && (
          <motion.aside
            key="side"
            className="ios-files-side"
            aria-label="Locations"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 420, damping: 40 }}
          >
            <h2>Browse</h2>
            {SIDE.map((g) => (
              <section key={g.group}>
                <div className="ios-files-group">{g.group}</div>
                <div className="ios-card">
                  {g.items.map((i) => {
                    const active = loc === i.loc || loc.startsWith(`${i.loc}/`);
                    return (
                      <button key={i.loc} className={`ios-row ios-files-link${active ? " is-active" : ""}`} onClick={() => go(i.loc)}>
                        <i.Icon size={20} className="ios-files-link-ico" aria-hidden="true" />
                        <span className="ios-row-text">
                          <strong>{i.label}</strong>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>
            ))}
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
}
