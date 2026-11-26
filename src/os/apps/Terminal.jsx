import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  certifications,
  education,
  experience,
  profile,
  projects,
  skillGroups,
} from "../../data/site";

const PROMPT = "abhyudai@portfolio ~ %";
const APP_ROUTES = { notes: "/notes/about-me", finder: "/finder", preview: "/preview", mail: "/mail", terminal: "/terminal" };

const HELP = `Available commands:
  whoami        who I am, in one line
  about         a short introduction
  experience    roles I've held
  projects      things I've built
  skills        my stack
  certs         certifications
  education     degree and university
  contact       how to reach me
  resume        open my resume in Preview
  open <app>    open notes | finder | preview | mail
  github        open my GitHub
  linkedin      open my LinkedIn
  clear         clear the screen`;

function run(cmd, navigate) {
  const [name, ...args] = cmd.trim().split(/\s+/);
  switch ((name || "").toLowerCase()) {
    case "":
      return null;
    case "help":
      return HELP;
    case "whoami":
      return `${profile.name} — ${profile.role} @ ${profile.company}`;
    case "about":
      return profile.bio;
    case "experience":
      return experience.map((r) => `• ${r.title}, ${r.company} (${r.duration})\n  ${r.summary}`).join("\n");
    case "projects":
      return (
        projects.map((p) => `• ${p.title} — ${p.subtitle}\n  ${p.href}`).join("\n") +
        "\n\nTip: open finder for details."
      );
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
      navigate(APP_ROUTES.preview);
      return "Opening resume in Preview…";
    case "open": {
      const target = (args[0] || "").toLowerCase();
      if (!APP_ROUTES[target]) return "usage: open notes | finder | preview | mail";
      navigate(APP_ROUTES[target]);
      return `Opening ${target}…`;
    }
    case "github":
      window.open(profile.github, "_blank", "noopener");
      return "Opening GitHub…";
    case "linkedin":
      window.open(profile.linkedin, "_blank", "noopener");
      return "Opening LinkedIn…";
    case "sudo":
      return "Nice try.";
    default:
      return `zsh: command not found: ${name}. Type 'help' for available commands.`;
  }
}

export default function Terminal() {
  const navigate = useNavigate();
  const [lines, setLines] = useState([{ type: "out", text: "Type 'help' for available commands" }]);
  const [input, setInput] = useState("");
  const history = useRef([]);
  const hIndex = useRef(-1);
  const inputRef = useRef(null);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [lines]);

  const submit = (e) => {
    e.preventDefault();
    const cmd = input;
    setInput("");
    hIndex.current = -1;
    if (cmd.trim()) history.current.unshift(cmd);
    if (cmd.trim().toLowerCase() === "clear") {
      setLines([]);
      return;
    }
    const out = run(cmd, navigate);
    setLines((l) => [...l, { type: "in", text: cmd }, ...(out ? [{ type: "out", text: out }] : [])]);
  };

  const onKeyDown = (e) => {
    const h = history.current;
    if (e.key === "ArrowUp" && h.length) {
      e.preventDefault();
      hIndex.current = Math.min(hIndex.current + 1, h.length - 1);
      setInput(h[hIndex.current]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      hIndex.current = Math.max(hIndex.current - 1, -1);
      setInput(hIndex.current === -1 ? "" : h[hIndex.current]);
    }
  };

  return (
    <div className="term" onClick={() => inputRef.current?.focus()}>
      {lines.map((l, i) =>
        l.type === "in" ? (
          <div key={i} className="term-line">
            <span className="term-prompt">{PROMPT}</span> {l.text}
          </div>
        ) : (
          <pre key={i} className="term-out">
            {l.text}
          </pre>
        )
      )}
      <form onSubmit={submit} className="term-line">
        <span className="term-prompt">{PROMPT}</span>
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
