import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { certifications, education, experience, profile, projects, skillGroups } from "../../data/site";
import { resolve } from "../../data/fs";

const HOST = "portfolio";
const START = Date.now();

const HELP = `available commands:

  help              show this help
  clear             clear the terminal
  pwd               print working directory
  cd <dir>          change directory
  ls [dir]          list directory contents
  cat <file>        print a file
  open <file|app>   open a file in TextEdit/Preview, or an app
  echo <text>       print text
  whoami            print current user
  hostname          print machine hostname
  date              current date and time
  uptime            how long the system's been up
  history           command history
  neofetch          system info (try it)

  about · experience · projects · skills · certs · education · contact
  resume · github · linkedin

tip: there's an about.txt in ~/Documents … cat it.`;

const APP_ROUTES = {
  notes: "/notes/about-me",
  finder: "/finder/recents",
  claude: "/claude",
  linkedin: "/linkedin",
  messages: "/messages",
  photos: "/photos",
  music: "/music",
  settings: "/settings",
  mail: "/mail",
  preview: "/preview",
};

const cwdLabel = (cwd) => (cwd.length ? cwd[cwd.length - 1] : "~");

function neofetch() {
  const art = [
    "   _____         ",
    "  /  _  \\        ",
    " /  /_\\  \\       ",
    "/    |    \\      ",
    "\\____|__  /      ",
    "        \\/  AS   ",
    "                 ",
  ];
  const info = [
    `abhyudai@${HOST}`,
    "----------------",
    "OS: PortfolioOS 1.0",
    `Role: ${profile.role} @ ${profile.company}`,
    "Shell: zsh (pretend)",
    "Stack: Python · FastAPI · LangChain · React",
    "Focus: LLM apps · RAG · AI agents",
    `Uptime: ${Math.round((Date.now() - START) / 1000)}s`,
  ];
  return art.map((l, i) => `${l} ${info[i] ?? ""}`).concat(info.slice(art.length)).join("\n");
}

function run(raw, ctx) {
  const { cwd, setCwd, history, navigate } = ctx;
  const [name, ...args] = raw.trim().split(/\s+/);
  const arg = args.join(" ");
  switch ((name || "").toLowerCase()) {
    case "":
      return null;
    case "help":
      return HELP;
    case "pwd":
      return `/Users/abhyudai${cwd.length ? `/${cwd.join("/")}` : ""}`;
    case "cd": {
      if (!arg || arg === "~") {
        setCwd([]);
        return null;
      }
      const { node, parts } = resolve(arg, cwd);
      if (!node) return `cd: no such file or directory: ${arg}`;
      if (node.type !== "dir") return `cd: not a directory: ${arg}`;
      setCwd(parts);
      return null;
    }
    case "ls": {
      const { node } = resolve(arg || ".", cwd);
      if (!node) return `ls: ${arg}: No such file or directory`;
      if (node.type === "file") return arg;
      return Object.entries(node.children)
        .map(([n, c]) => (c.type === "dir" ? `${n}/` : n))
        .join("   ");
    }
    case "cat": {
      if (!arg) return "usage: cat <file>";
      const { node } = resolve(arg, cwd);
      if (!node) return `cat: ${arg}: No such file or directory`;
      if (node.type === "dir") return `cat: ${arg}: Is a directory`;
      if (node.kind === "pdf") return "cat: that's a PDF. try: open resume.pdf";
      return node.content;
    }
    case "open": {
      if (!arg) return "usage: open <file|app>";
      const app = APP_ROUTES[arg.toLowerCase()];
      if (app) {
        navigate(app);
        return null;
      }
      const { node, parts } = resolve(arg, cwd);
      if (!node) return `The file ${arg} does not exist.`;
      if (node.type === "dir") navigate(`/finder/${parts.join("/")}`);
      else if (node.kind === "pdf") navigate("/preview");
      else navigate(`/textedit/${encodeURIComponent(`~/${parts.join("/")}`)}`);
      return null;
    }
    case "echo":
      return arg;
    case "whoami":
      return "abhyudai";
    case "hostname":
      return `${HOST}.local`;
    case "date":
      return new Date().toString();
    case "uptime":
      return `up ${Math.round((Date.now() - START) / 1000)} seconds, 1 user, load averages: 0.42 0.27 0.19`;
    case "history":
      return history.map((h, i) => `${String(i + 1).padStart(4)}  ${h}`).join("\n");
    case "neofetch":
      return neofetch();
    case "about":
      return profile.bio;
    case "experience":
      return experience.map((r) => `• ${r.title}, ${r.company} (${r.duration})\n  ${r.summary}`).join("\n");
    case "projects":
      return projects.map((p) => `• ${p.title} — ${p.subtitle}\n  ${p.href}`).join("\n");
    case "skills":
      return Object.entries(skillGroups)
        .map(([g, items]) => `${g.padEnd(17)} ${items.map((s) => s.name).join(", ")}`)
        .join("\n");
    case "certs":
    case "certifications":
      return certifications.map((c) => `• ${c.title} — ${c.issuer} (${c.date})`).join("\n");
    case "education":
      return `${education.degree}\n${education.school} · ${education.dates}`;
    case "contact":
      return `email     ${profile.email}\nlinkedin  ${profile.linkedin}\ngithub    ${profile.github}`;
    case "resume":
      navigate("/preview");
      return null;
    case "github":
      window.open(profile.github, "_blank", "noopener");
      return "opening GitHub…";
    case "linkedin":
      window.open(profile.linkedin, "_blank", "noopener");
      return "opening LinkedIn…";
    case "sudo":
      return "abhyudai is not in the sudoers file. This incident will be reported. 🙂";
    case "exit":
      return "there's no escape. try 'help'.";
    default:
      return `zsh: command not found: ${name}`;
  }
}

export default function Terminal() {
  const navigate = useNavigate();
  const [lines, setLines] = useState([{ type: "out", text: "Type 'help' for available commands" }]);
  const [input, setInput] = useState("");
  const [cwd, setCwd] = useState([]);
  const [history, setHistory] = useState([]);
  const hIndex = useRef(-1);
  const inputRef = useRef(null);
  const endRef = useRef(null);
  const prompt = `abhyudai@${HOST} ${cwdLabel(cwd)} %`;

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [lines]);

  const submit = (e) => {
    e.preventDefault();
    const cmd = input;
    setInput("");
    hIndex.current = -1;
    const nextHistory = cmd.trim() ? [...history, cmd] : history;
    setHistory(nextHistory);
    if (cmd.trim().toLowerCase() === "clear") {
      setLines([]);
      return;
    }
    const out = run(cmd, { cwd, setCwd, history: nextHistory, navigate });
    setLines((l) => [...l, { type: "in", prompt, text: cmd }, ...(out ? [{ type: "out", text: out }] : [])]);
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowUp" && history.length) {
      e.preventDefault();
      hIndex.current = Math.min(hIndex.current + 1, history.length - 1);
      setInput(history[history.length - 1 - hIndex.current]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      hIndex.current = Math.max(hIndex.current - 1, -1);
      setInput(hIndex.current === -1 ? "" : history[history.length - 1 - hIndex.current]);
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  };

  return (
    <div className="term" onClick={() => inputRef.current?.focus()}>
      {lines.map((l, i) =>
        l.type === "in" ? (
          <div key={i} className="term-line">
            <span className="term-prompt">{l.prompt}</span> {l.text}
          </div>
        ) : (
          <pre key={i} className="term-out">
            {l.text}
          </pre>
        )
      )}
      <form onSubmit={submit} className="term-line">
        <span className="term-prompt">{prompt}</span>
        <input
          ref={inputRef}
          className="term-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          aria-label="Terminal input"
          autoComplete="off"
          spellCheck={false}
          autoFocus
        />
      </form>
      <div ref={endRef} />
    </div>
  );
}
