/* eslint-disable react-refresh/only-export-components */
import {
  Asterisk,
  FileText,
  Flower2,
  Mail,
  MessageCircle,
  Music2,
  NotebookPen,
  Settings as SettingsIcon,
  Smile,
  SquareTerminal,
  Trash2,
} from "lucide-react";
import { LinkedinIcon } from "../components/ui/BrandIcons";
import Notes from "./apps/Notes";
import Terminal from "./apps/Terminal";
import Finder from "./apps/Finder";
import Preview from "./apps/Preview";
import MailApp from "./apps/Mail";
import Claude from "./apps/Claude";
import LinkedIn from "./apps/LinkedIn";
import Messages from "./apps/Messages";
import Photos from "./apps/Photos";
import Music from "./apps/Music";
import Settings from "./apps/Settings";
import TextEdit from "./apps/TextEdit";

// Every app. `size` is the preferred window size (shrunk to fit small screens),
// `offset` its starting position as a fraction of the free desktop area.
// `prefix` is the URL prefix; apps with state in the URL (Notes, Finder,
// TextEdit) build the rest of the path in Desktop.jsx.
export const APPS = [
  { id: "finder", name: "Finder", title: "Finder", prefix: "/finder", Icon: Smile, tile: "linear-gradient(180deg,#6dd5fa,#1e6fff)", size: { w: 860, h: 520 }, offset: { x: 0.18, y: 0.12 }, Component: Finder },
  { id: "notes", name: "Notes", title: "Notes", prefix: "/notes", Icon: NotebookPen, tile: "linear-gradient(180deg,#fff6c9 0%,#ffe066 30%,#f5b800 100%)", iconColor: "#6b4f00", size: { w: 1000, h: 620 }, offset: { x: 0.08, y: 0.03 }, Component: Notes },
  { id: "claude", name: "Claude", title: "Claude", prefix: "/claude", Icon: Asterisk, tile: "linear-gradient(180deg,#e88a65,#c9643f)", size: { w: 900, h: 600 }, offset: { x: 0.14, y: 0.06 }, Component: Claude },
  { id: "linkedin", name: "LinkedIn", title: "LinkedIn", prefix: "/linkedin", Icon: LinkedinIcon, tile: "linear-gradient(180deg,#2d8cff,#0a66c2)", size: { w: 760, h: 620 }, offset: { x: 0.2, y: 0.04 }, Component: LinkedIn },
  { id: "messages", name: "Messages", title: "Messages", prefix: "/messages", Icon: MessageCircle, tile: "linear-gradient(180deg,#6cf07d,#22c03b)", size: { w: 860, h: 560 }, offset: { x: 0.3, y: 0.08 }, Component: Messages },
  { id: "photos", name: "Photos", title: "Photos", prefix: "/photos", Icon: Flower2, tile: "conic-gradient(from 0deg,#ff5f57,#febc2e,#28c840,#2d8cff,#a855f7,#ff5f57)", size: { w: 860, h: 560 }, offset: { x: 0.1, y: 0.1 }, Component: Photos },
  { id: "music", name: "Music", title: "Music", prefix: "/music", Icon: Music2, tile: "linear-gradient(180deg,#ff6b81,#fa2d48)", size: { w: 900, h: 560 }, offset: { x: 0.12, y: 0.08 }, Component: Music },
  { id: "terminal", name: "Terminal", title: "abhyudai — zsh", prefix: "/terminal", Icon: SquareTerminal, tile: "linear-gradient(180deg,#3a3a3c,#0d0d0d)", size: { w: 740, h: 460 }, offset: { x: 0.04, y: 0.02 }, Component: Terminal },
  { id: "settings", name: "System Settings", title: "System Settings", prefix: "/settings", Icon: SettingsIcon, tile: "linear-gradient(180deg,#c7c7cc,#8e8e93)", size: { w: 820, h: 540 }, offset: { x: 0.1, y: 0.08 }, Component: Settings },
  { id: "textedit", name: "TextEdit", title: "TextEdit", prefix: "/textedit", Icon: FileText, tile: "linear-gradient(180deg,#ffffff,#d9d9de)", iconColor: "#4a4a4f", size: { w: 640, h: 500 }, offset: { x: 0.36, y: 0.1 }, Component: TextEdit },
  { id: "preview", name: "Preview", title: "resume.pdf", prefix: "/preview", Icon: FileText, tile: "linear-gradient(180deg,#f2f2f7,#c7c7cc)", iconColor: "#d1342f", size: { w: 780, h: 660 }, offset: { x: 0.3, y: 0.01 }, Component: Preview },
  { id: "mail", name: "Mail", title: "New Message", prefix: "/mail", Icon: Mail, tile: "linear-gradient(180deg,#63b3ff,#0a6cff)", size: { w: 620, h: 480 }, offset: { x: 0.34, y: 0.12 }, Component: MailApp },
];

export const DOCK = ["finder", "notes", "claude", "linkedin", "messages", "photos", "music", "terminal", "settings"];

export const TRASH = { id: "trash", name: "Bin", Icon: Trash2, tile: "linear-gradient(180deg,rgba(255,255,255,.35),rgba(255,255,255,.12))" };

export const getApp = (id) => APPS.find((a) => a.id === id);

export function appFromPath(pathname) {
  const app = APPS.find((a) => pathname === a.prefix || pathname.startsWith(`${a.prefix}/`));
  return app ? app.id : null;
}

export function AppTile({ app, size = 48 }) {
  const { Icon } = app;
  return (
    <span className="app-tile" style={{ background: app.tile, width: size, height: size, color: app.iconColor || "#fff" }}>
      <Icon className="app-tile-icon" strokeWidth={1.9} />
    </span>
  );
}
