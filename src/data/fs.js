// Virtual file system shared by Finder, Terminal and TextEdit.
// A node is either a folder `{ type: "dir", children }` or a file
// `{ type: "file", kind: "txt" | "md" | "pdf" | "link", content | href }`.
import { certifications, education, experience, profile, projects } from "./site";

const projectFile = (p) => ({
  type: "file",
  kind: "md",
  content: [
    `# ${p.title}`,
    `${p.subtitle}`,
    "",
    p.description,
    "",
    ...p.highlights.map((h) => `- ${h}`),
    "",
    `Stack: ${p.techStack.join(", ")}`,
    `Code: ${p.href}`,
  ].join("\n"),
});

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const README = `hi, welcome to my corner of the internet.

this site is built like a desktop. a few things to try:

- open Notes for the short version of who I am
- ask the Claude app anything about my work
- open Terminal and type 'help'
- browse my projects in Finder → Documents → projects
- change the wallpaper and appearance in Settings

if you'd rather just talk: ${profile.email}

— ${profile.firstName}`;

export const fs = {
  type: "dir",
  children: {
    Desktop: {
      type: "dir",
      children: {
        "read-me.txt": { type: "file", kind: "txt", content: README },
        "resume.pdf": { type: "file", kind: "pdf", href: profile.resume },
      },
    },
    Documents: {
      type: "dir",
      children: {
        "about.txt": {
          type: "file",
          kind: "txt",
          content: `${profile.name}\n${profile.role} @ ${profile.company}\n\n${profile.bio}\n\nEducation: ${education.degree}, ${education.school} (${education.dates})`,
        },
        "experience.md": {
          type: "file",
          kind: "md",
          content: experience
            .map((r) => `## ${r.company} — ${r.title}\n${r.duration}\n\n${r.highlights.map((h) => `- ${h}`).join("\n")}`)
            .join("\n\n"),
        },
        "certifications.txt": {
          type: "file",
          kind: "txt",
          content: certifications.map((c) => `${c.title} — ${c.issuer} (${c.date})`).join("\n"),
        },
        projects: {
          type: "dir",
          children: Object.fromEntries(projects.map((p) => [`${slug(p.title)}.md`, projectFile(p)])),
        },
      },
    },
    Downloads: {
      type: "dir",
      children: {
        "abhyudai-shrivastava-resume.pdf": { type: "file", kind: "pdf", href: profile.resume },
      },
    },
    Pictures: { type: "dir", children: {} },
  },
};

export const bin = {
  type: "dir",
  children: {
    "resume_final_FINAL_v7.txt": {
      type: "file",
      kind: "txt",
      content: "this was version 7 of my resume. there were 11. the current one is in Downloads.",
    },
    "prompt_that_worked_once.txt": {
      type: "file",
      kind: "txt",
      content:
        "\"please respond ONLY in valid JSON. no markdown. I am begging you.\"\n\nlesson learned: validate with a schema and retry instead of begging.",
    },
    "todo_before_demo.txt": {
      type: "file",
      kind: "txt",
      content: "- add a fallback provider\n- add a timeout\n- add a fallback for the fallback\n- sleep (skipped)",
    },
  },
};

// Resolve "~/Documents/projects" style paths. Returns the node or null.
export function resolve(path, cwd = []) {
  const parts = path.startsWith("~") || path.startsWith("/") ? [] : [...cwd];
  for (const seg of path.replace(/^~\/?|^\//, "").split("/").filter(Boolean)) {
    if (seg === ".") continue;
    if (seg === "..") parts.pop();
    else parts.push(seg);
  }
  let node = fs;
  for (const seg of parts) {
    node = node.type === "dir" ? node.children[seg] : null;
    if (!node) return { node: null, parts };
  }
  return { node, parts };
}
