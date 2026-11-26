/* eslint-disable react-refresh/only-export-components */
import {
  ClaudeIcon,
  FinderIcon,
  LinkedInIcon,
  MailIcon,
  MessagesIcon,
  MusicIcon,
  NotesIcon,
  PhotosIcon,
  PreviewIcon,
  SettingsIcon,
  TerminalIcon,
  TextEditIcon,
  TrashIcon,
} from "../icons/AppIcons";
import Notes from "../apps/Notes";
import Terminal from "../apps/Terminal";
import Finder from "../apps/Finder";
import Preview from "../apps/Preview";
import MailApp from "../apps/Mail";
import Claude from "../apps/Claude";
import LinkedIn from "../apps/LinkedIn";
import Messages from "../apps/Messages";
import Photos from "../apps/Photos";
import Music from "../apps/Music";
import Settings from "../apps/Settings";
import TextEdit from "../apps/TextEdit";

// Every app. `size` is the preferred window size (shrunk to fit small screens),
// `offset` its starting position as a fraction of the free desktop area.
// `prefix` is the URL prefix. `unified` = sidebar runs to the top of the
// window with the traffic lights inside it (like real Notes/Finder).
// `hidden` apps open files but are not listed in Applications or Spotlight.
export const APPS = [
  { id: "finder", name: "Finder", title: "Finder", prefix: "/finder", Glyph: FinderIcon, unified: true, size: { w: 880, h: 520 }, offset: { x: 0.18, y: 0.12 }, Component: Finder },
  { id: "notes", name: "Notes", title: "Notes", prefix: "/notes", Glyph: NotesIcon, unified: true, size: { w: 1000, h: 620 }, offset: { x: 0.08, y: 0.03 }, Component: Notes },
  { id: "claude", name: "Claude", title: "Claude", prefix: "/claude", Glyph: ClaudeIcon, unified: true, size: { w: 900, h: 600 }, offset: { x: 0.14, y: 0.06 }, Component: Claude },
  { id: "linkedin", name: "LinkedIn", title: "LinkedIn", prefix: "/linkedin", Glyph: LinkedInIcon, size: { w: 760, h: 620 }, offset: { x: 0.2, y: 0.04 }, Component: LinkedIn },
  { id: "messages", name: "Messages", title: "Messages", prefix: "/messages", Glyph: MessagesIcon, unified: true, size: { w: 880, h: 560 }, offset: { x: 0.3, y: 0.08 }, Component: Messages },
  { id: "photos", name: "Photos", title: "Photos", prefix: "/photos", Glyph: PhotosIcon, unified: true, size: { w: 880, h: 560 }, offset: { x: 0.1, y: 0.1 }, Component: Photos },
  { id: "music", name: "Music", title: "Music", prefix: "/music", Glyph: MusicIcon, unified: true, size: { w: 920, h: 580 }, offset: { x: 0.12, y: 0.08 }, Component: Music },
  { id: "terminal", name: "Terminal", title: "abhyudai - zsh - 80×24", prefix: "/terminal", Glyph: TerminalIcon, size: { w: 740, h: 460 }, offset: { x: 0.04, y: 0.02 }, Component: Terminal },
  { id: "settings", name: "System Settings", title: "System Settings", prefix: "/settings", Glyph: SettingsIcon, unified: true, size: { w: 840, h: 560 }, offset: { x: 0.1, y: 0.08 }, Component: Settings },
  { id: "textedit", name: "TextEdit", title: "TextEdit", hidden: true, prefix: "/textedit", Glyph: TextEditIcon, size: { w: 640, h: 500 }, offset: { x: 0.36, y: 0.1 }, Component: TextEdit },
  { id: "preview", name: "Preview", title: "resume.pdf", prefix: "/preview", Glyph: PreviewIcon, size: { w: 780, h: 660 }, offset: { x: 0.3, y: 0.01 }, Component: Preview },
  { id: "mail", name: "Mail", title: "New Message", prefix: "/mail", Glyph: MailIcon, size: { w: 620, h: 480 }, offset: { x: 0.34, y: 0.12 }, Component: MailApp },
];

export const DOCK = ["finder", "notes", "claude", "linkedin", "messages", "photos", "music", "terminal", "settings"];

export const TRASH = { id: "trash", name: "Bin", Glyph: TrashIcon };

export const getApp = (id) => APPS.find((a) => a.id === id);

export function appFromPath(pathname) {
  const app = APPS.find((a) => pathname === a.prefix || pathname.startsWith(`${a.prefix}/`));
  return app ? app.id : null;
}

export function AppTile({ app, size = 48 }) {
  const { Glyph } = app;
  return (
    <span className="app-tile" style={{ width: size, height: size }}>
      <Glyph />
    </span>
  );
}
