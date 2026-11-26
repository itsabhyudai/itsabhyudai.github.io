import { useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  AppWindow,
  ChevronLeft,
  Clock,
  Download,
  FileText,
  FolderClosed,
  Image,
  LayoutGrid,
  List,
  Monitor,
  Trash2,
} from "lucide-react";
import { useWM } from "../WindowManager";
import { FolderIcon } from "../icons";
import { APPS, AppTile } from "../apps";
import { bin, fs, resolve } from "../../data/fs";

const SIDEBAR = [
  { group: "Favourites", items: [
    { loc: "recents", label: "Recents", Icon: Clock },
    { loc: "applications", label: "Applications", Icon: AppWindow },
    { loc: "Desktop", label: "Desktop", Icon: Monitor },
    { loc: "Documents", label: "Documents", Icon: FolderClosed },
    { loc: "Downloads", label: "Downloads", Icon: Download },
    { loc: "Pictures", label: "Pictures", Icon: Image },
  ] },
  { group: "Locations", items: [{ loc: "bin", label: "Bin", Icon: Trash2 }] },
];

// Every file in the tree, for "Recents".
function allFiles(node = fs, path = "~") {
  return Object.entries(node.children).flatMap(([name, n]) =>
    n.type === "dir" ? allFiles(n, `${path}/${name}`) : [{ name, node: n, path: `${path}/${name}` }]
  );
}

function entriesFor(loc) {
  if (loc === "recents") return allFiles().slice(0, 8);
  if (loc === "applications") return APPS.map((a) => ({ name: a.name, app: a }));
  if (loc === "bin")
    return Object.entries(bin.children).map(([name, node]) => ({ name, node, path: `bin/${name}` }));
  const { node } = resolve(`~/${loc}`);
  if (!node || node.type !== "dir") return [];
  return Object.entries(node.children).map(([name, n]) => ({ name, node: n, path: `~/${loc}/${name}`, loc: `${loc}/${name}` }));
}

function Glyph({ entry, big }) {
  if (entry.app) return <AppTile app={entry.app} size={big ? 54 : 18} />;
  if (entry.node.type === "dir") return <FolderIcon className={big ? "finder-folder" : "finder-folder-sm"} />;
  return (
    <span className={`file-glyph file-${entry.node.kind}${big ? "" : " is-small"}`}>
      <FileText aria-hidden="true" />
      {big && <span className="file-ext">{entry.node.kind.toUpperCase()}</span>}
    </span>
  );
}

export default function Finder() {
  const { finderLoc } = useWM();
  const navigate = useNavigate();
  const [view, setView] = useState("icons");
  const [selected, setSelected] = useState(null);
  const entries = entriesFor(finderLoc);
  const title =
    SIDEBAR.flatMap((g) => g.items).find((i) => i.loc === finderLoc)?.label || finderLoc.split("/").pop();
  const parent = finderLoc.includes("/") ? finderLoc.split("/").slice(0, -1).join("/") : null;

  const openEntry = (e) => {
    if (e.app) return navigate(e.app.prefix);
    if (e.node.type === "dir") return navigate(`/finder/${e.loc}`);
    if (e.node.kind === "pdf") return navigate("/preview");
    navigate(`/textedit/${encodeURIComponent(e.path)}`);
  };

  return (
    <div className="finder">
      <aside className="finder-side">
        {SIDEBAR.map((g) => (
          <div key={g.group}>
            <div className="finder-group">{g.group}</div>
            {g.items.map((i) => (
              <button
                key={i.loc}
                className={`finder-link${finderLoc === i.loc || finderLoc.startsWith(`${i.loc}/`) ? " is-active" : ""}`}
                onClick={() => navigate(`/finder/${i.loc}`)}
              >
                <i.Icon size={15} aria-hidden="true" /> {i.label}
              </button>
            ))}
          </div>
        ))}
      </aside>
      <div className="finder-main">
        <div className="finder-path">
          <button className="finder-back" disabled={!parent} onClick={() => parent && navigate(`/finder/${parent}`)} aria-label="Back">
            <ChevronLeft size={16} />
          </button>
          <span className="finder-title">{title}</span>
          <div className="finder-views">
            <button className={view === "icons" ? "is-on" : ""} onClick={() => setView("icons")} aria-label="Icon view">
              <LayoutGrid size={14} />
            </button>
            <button className={view === "list" ? "is-on" : ""} onClick={() => setView("list")} aria-label="List view">
              <List size={14} />
            </button>
          </div>
        </div>

        {entries.length === 0 ? (
          <div className="finder-empty">
            {finderLoc === "Pictures" ? "Photos live in the Photos app." : "This folder is empty."}
          </div>
        ) : view === "icons" ? (
          <div className="finder-grid">
            {entries.map((e) => (
              <button
                key={e.name}
                className={`finder-tile${selected === e.name ? " is-selected" : ""}`}
                onClick={() => setSelected(e.name)}
                onDoubleClick={() => openEntry(e)}
                onKeyDown={(k) => k.key === "Enter" && openEntry(e)}
              >
                <Glyph entry={e} big />
                <span className="finder-name">{e.name}</span>
              </button>
            ))}
          </div>
        ) : (
          <div className="finder-list">
            {entries.map((e) => (
              <button
                key={e.name}
                className={`finder-row${selected === e.name ? " is-selected" : ""}`}
                onClick={() => setSelected(e.name)}
                onDoubleClick={() => openEntry(e)}
                onKeyDown={(k) => k.key === "Enter" && openEntry(e)}
              >
                <Glyph entry={e} />
                <span className="finder-row-name">{e.name}</span>
                <span className="finder-row-kind">
                  {e.app ? "Application" : e.node.type === "dir" ? "Folder" : `${e.node.kind.toUpperCase()} file`}
                </span>
              </button>
            ))}
          </div>
        )}
        <div className="finder-status">
          {entries.length} item{entries.length === 1 ? "" : "s"} · double-click to open
        </div>
      </div>
    </div>
  );
}
