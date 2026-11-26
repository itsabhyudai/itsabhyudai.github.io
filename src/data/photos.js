// Photos app. Drop images into `public/photos/` and set `file` below
// (e.g. file: "convocation.jpg"). Entries without a file show a placeholder.
export const photos = [
  { caption: "convocation 2026", file: null },
  { caption: "HackIt '25 — organising team", file: null },
  { caption: "AIKYAM core team", file: null },
  { caption: "C-DAC Patna internship", file: null },
  { caption: "first day at Technosys", file: null },
  { caption: "hackathon night", file: null },
  { caption: "tech event on campus", file: null },
  { caption: "with the team", file: null },
  { caption: "demo day", file: null },
];

export const photoSrc = (p) => (p.file ? `${import.meta.env.BASE_URL}photos/${p.file}` : null);
