import {
  AcademicCapIcon,
  BriefcaseIcon,
  ChatBubbleLeftRightIcon,
  CpuChipIcon,
  IdentificationIcon,
  TrophyIcon,
  WrenchScrewdriverIcon,
} from "@heroicons/react/24/outline";
// Every note shown in the Notes app (desktop and mobile) is built here from
// `site.js`, so content lives in one place.
import {
  achievements,
  certifications,
  education,
  experience,
  profile,
  projects,
  skillGroups,
} from "./site";

export const notes = [
  {
    slug: "about-me",
    Icon: IdentificationIcon,
    title: "about me",
    group: "Pinned",
    daysAgo: 0,
    preview: `${profile.role} at ${profile.company}, building production Generative AI applications.`,
    blocks: [
      {
        type: "p",
        text: `Hi, I'm ${profile.firstName}. I'm an ${profile.role} at ${profile.company}, building production Generative AI applications: LLM pipelines, RAG systems and AI agents.`,
      },
      {
        type: "p",
        text: "What interests me most is the engineering behind AI systems: retrieval quality, structured outputs, guardrails, evaluation, and everything it takes to make an LLM dependable inside a real product, not just impressive in a demo.",
      },
      { type: "h", text: "what I work on" },
      {
        type: "list",
        items: [
          "LLM applications with multi-model support (OpenAI, Claude, Gemini) and fallbacks",
          "RAG pipelines: ingestion, embeddings, vector search, grounded answers",
          "Guardrails: structured outputs, confidence scoring, human-in-the-loop review",
          "FastAPI backends and React interfaces that carry the model to the user",
        ],
      },
      { type: "h", text: "quick links" },
      {
        type: "links",
        items: [
          { label: "Resume", href: profile.resume },
          { label: "GitHub", href: profile.github },
          { label: "LinkedIn", href: profile.linkedin },
          { label: "Email", href: `mailto:${profile.email}` },
        ],
      },
    ],
  },
  {
    slug: "experience",
    Icon: BriefcaseIcon,
    title: "experience",
    group: "Today",
    daysAgo: 0,
    preview: `${experience[0].title} at ${experience[0].company} · ${experience.length} roles`,
    blocks: experience.map((role) => ({
      type: "entry",
      title: role.company,
      meta: `${role.title} · ${role.duration}`,
      items: role.highlights,
      tags: role.stack,
    })),
  },
  {
    slug: "projects",
    Icon: WrenchScrewdriverIcon,
    title: "projects",
    group: "Today",
    daysAgo: 0,
    preview: projects
      .slice(0, 3)
      .map((p) => p.title)
      .join(", "),
    blocks: projects.map((p) => ({
      type: "entry",
      title: p.title,
      meta: p.subtitle,
      text: p.description,
      items: p.highlights,
      tags: p.techStack,
      href: p.href,
    })),
  },
  {
    slug: "skills",
    Icon: CpuChipIcon,
    title: "skills",
    group: "Previous 7 Days",
    daysAgo: 3,
    preview: Object.keys(skillGroups).join(" · "),
    blocks: Object.entries(skillGroups).flatMap(([group, items]) => [
      { type: "h", text: group.toLowerCase() },
      { type: "tags", items: items.map((s) => s.name) },
    ]),
  },
  {
    slug: "certifications",
    Icon: TrophyIcon,
    title: "certifications",
    group: "Previous 7 Days",
    daysAgo: 5,
    preview: certifications.map((c) => c.issuer).join(", "),
    blocks: [
      {
        type: "list",
        items: certifications.map((c) => `${c.title}, ${c.issuer}, ${c.date}`),
      },
    ],
  },
  {
    slug: "education",
    Icon: AcademicCapIcon,
    title: "education & community",
    group: "Previous 30 Days",
    daysAgo: 14,
    preview: `${education.degree}, ${education.school}`,
    blocks: [
      {
        type: "entry",
        title: education.school,
        meta: `${education.degree} · ${education.dates}`,
      },
      { type: "h", text: "beyond the classroom" },
      {
        type: "list",
        items: achievements.map((a) => `${a.title}: ${a.detail}`),
      },
    ],
  },
  {
    slug: "contact",
    Icon: ChatBubbleLeftRightIcon,
    title: "contact",
    group: "Older",
    daysAgo: 45,
    preview: "Open to AI engineering roles and interesting collaborations.",
    blocks: [
      {
        type: "p",
        text: `I'm open to AI engineering roles and interesting collaborations. I'm based in ${profile.location}, ${profile.availability.toLowerCase()}. Email is the fastest way to reach me.`,
      },
      {
        type: "links",
        items: [
          { label: profile.email, href: `mailto:${profile.email}` },
          { label: "LinkedIn", href: profile.linkedin },
          { label: "GitHub", href: profile.github },
          { label: "Resume (PDF)", href: profile.resume },
        ],
      },
    ],
  },
];

export const noteGroups = [...new Set(notes.map((n) => n.group))];

// Each note gets a date relative to today, so "Today" always means today.
export function noteDate(note) {
  const d = new Date();
  d.setDate(d.getDate() - note.daysAgo);
  d.setHours(10 + (note.daysAgo % 8), 12 + note.daysAgo, 0, 0);
  return d;
}

export const findNote = (slug) => notes.find((n) => n.slug === slug) || notes[0];

// Plain-text version of a note, used by search and the Terminal.
export function noteText(note) {
  return note.blocks
    .map((b) =>
      [b.text, b.title, b.meta, ...(b.items || []).map((i) => (typeof i === "string" ? i : i.label)), ...(b.tags || [])]
        .filter(Boolean)
        .join(" ")
    )
    .join(" ");
}
