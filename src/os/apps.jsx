/* eslint-disable react-refresh/only-export-components */
import { FileText, FolderOpen, Mail, NotebookPen, SquareTerminal } from "lucide-react";
import Notes from "./apps/Notes";
import Terminal from "./apps/Terminal";
import Finder from "./apps/Finder";
import Preview from "./apps/Preview";
import MailApp from "./apps/Mail";

// Every app on the desktop. `size` is the preferred window size; it shrinks
// to fit smaller screens when the window opens.
export const APPS = [
  {
    id: "finder",
    name: "Finder",
    title: "Projects",
    route: "/finder",
    Icon: FolderOpen,
    tile: "linear-gradient(180deg,#5ac8fa,#1677ff)",
    size: { w: 820, h: 520 },
    offset: { x: 0.16, y: 0.1 },
    Component: Finder,
  },
  {
    id: "notes",
    name: "Notes",
    title: "Notes",
    route: "/notes",
    Icon: NotebookPen,
    tile: "linear-gradient(180deg,#ffe58a,#f5b800)",
    iconColor: "#5b4300",
    size: { w: 980, h: 600 },
    offset: { x: 0.08, y: 0.04 },
    Component: Notes,
  },
  {
    id: "terminal",
    name: "Terminal",
    title: "abhyudai — zsh",
    route: "/terminal",
    Icon: SquareTerminal,
    tile: "linear-gradient(180deg,#3a3a3c,#111)",
    size: { w: 720, h: 440 },
    offset: { x: 0.22, y: 0.14 },
    Component: Terminal,
  },
  {
    id: "preview",
    name: "Preview",
    title: "abhyudai-shrivastava-resume.pdf",
    route: "/preview",
    Icon: FileText,
    tile: "linear-gradient(180deg,#f2f2f7,#c7c7cc)",
    iconColor: "#d1342f",
    size: { w: 760, h: 640 },
    offset: { x: 0.3, y: 0.02 },
    Component: Preview,
  },
  {
    id: "mail",
    name: "Mail",
    title: "New Message",
    route: "/mail",
    Icon: Mail,
    tile: "linear-gradient(180deg,#63b3ff,#0a6cff)",
    size: { w: 620, h: 480 },
    offset: { x: 0.34, y: 0.12 },
    Component: MailApp,
  },
];

export const getApp = (id) => APPS.find((a) => a.id === id);

export function appFromPath(pathname) {
  if (pathname.startsWith("/notes")) return "notes";
  const app = APPS.find((a) => a.route === pathname);
  return app ? app.id : null;
}

export function AppTile({ app, size = 48 }) {
  const { Icon } = app;
  return (
    <span
      className="app-tile"
      style={{ background: app.tile, width: size, height: size, color: app.iconColor || "#fff" }}
    >
      <Icon strokeWidth={1.8} />
    </span>
  );
}
