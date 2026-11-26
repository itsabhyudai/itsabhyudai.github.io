// Wallpapers picked in Settings → Appearance. Photos are public domain
// (see public/wallpapers/CREDITS.md); the rest are CSS-only gradients.
const photo = (file) => `url(${import.meta.env.BASE_URL}wallpapers/${file}) center / cover no-repeat, #1b1b2f`;

export const wallpapers = [
  { id: "alpenglow", name: "Alpenglow", css: photo("alpenglow.jpg") },
  { id: "sierra-dusk", name: "Mountain Dusk", css: photo("sierra-dusk.jpg") },
  { id: "desert-gold", name: "Desert Gold", css: photo("desert-gold.jpg") },
  { id: "alpine-lake", name: "Alpine Lake", css: photo("alpine-lake.jpg") },
  { id: "snowfield", name: "Snowfield", css: photo("snowfield.jpg") },
  {
    id: "dusk",
    name: "Dusk",
    css: "radial-gradient(120% 80% at 80% 110%, rgba(255,159,104,.55), transparent 55%), radial-gradient(90% 70% at 10% 100%, rgba(214,72,117,.45), transparent 60%), radial-gradient(80% 60% at 50% 0%, rgba(64,98,196,.55), transparent 70%), linear-gradient(170deg,#0f1b3d 0%,#2b2364 45%,#6a2c6e 75%,#c25b5b 100%)",
  },
  {
    id: "aurora",
    name: "Aurora",
    css: "radial-gradient(70% 60% at 20% 20%, rgba(52,211,153,.55), transparent 60%), radial-gradient(60% 60% at 80% 30%, rgba(56,189,248,.45), transparent 60%), radial-gradient(80% 70% at 60% 100%, rgba(139,92,246,.5), transparent 60%), linear-gradient(180deg,#020617,#0b1d3a)",
  },
  {
    id: "sunrise",
    name: "Sunrise",
    css: "radial-gradient(90% 70% at 50% 110%, rgba(255,214,102,.9), transparent 55%), radial-gradient(80% 60% at 20% 20%, rgba(255,138,101,.7), transparent 60%), linear-gradient(180deg,#ff7e5f 0%,#feb47b 60%,#ffe29f 100%)",
  },
  {
    id: "ocean",
    name: "Ocean",
    css: "radial-gradient(80% 60% at 70% 20%, rgba(125,211,252,.55), transparent 60%), radial-gradient(90% 70% at 20% 100%, rgba(14,116,144,.8), transparent 60%), linear-gradient(170deg,#0c4a6e,#075985 50%,#0e7490)",
  },
  {
    id: "graphite",
    name: "Graphite",
    css: "radial-gradient(70% 60% at 30% 20%, rgba(255,255,255,.08), transparent 60%), linear-gradient(160deg,#1f2937,#111827 60%,#030712)",
  },
  {
    id: "meadow",
    name: "Meadow",
    css: "radial-gradient(90% 60% at 50% 0%, rgba(254,240,138,.6), transparent 60%), radial-gradient(90% 70% at 50% 110%, rgba(22,101,52,.9), transparent 60%), linear-gradient(180deg,#7dd3fc,#86efac 70%,#15803d)",
  },
];

export const getWallpaper = (id) => wallpapers.find((w) => w.id === id) || wallpapers[0];
