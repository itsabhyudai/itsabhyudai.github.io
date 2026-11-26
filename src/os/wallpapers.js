// Wallpapers shown in Settings → Appearance.
//
// Photo wallpapers are picked up automatically from the /wallpapers folder in
// the project root: add or delete a .jpg/.jpeg/.png/.webp/.avif file there and
// push — the next build includes exactly those files.
//   • Files are listed in filename order; the FIRST one is the default.
//   • An optional number prefix sets the order and is hidden from the name:
//     "01-alpenglow.jpg" → "Alpenglow", "02-sierra-dusk.jpg" → "Sierra Dusk".
// The CSS gradients below the photos are always available as extras.
const files = import.meta.glob("/wallpapers/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}", {
  eager: true,
  query: "?url",
  import: "default",
});

const stripOrder = (s) => s.replace(/^\d+[-_ ]*/, "");

const toName = (base) =>
  stripOrder(base)
    .split(/[-_ ]+/)
    .filter(Boolean)
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(" ");

const photos = Object.keys(files)
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
  .map((path) => {
    const base = path.split("/").pop().replace(/\.[^.]+$/, "");
    return {
      id: stripOrder(base).toLowerCase(),
      name: toName(base),
      css: `url("${files[path]}") center / cover no-repeat, #1b1b2f`,
    };
  });

export const wallpapers = [
  ...photos,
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

// Falls back to the default (first) wallpaper if a saved choice was removed.
export const getWallpaper = (id) => wallpapers.find((w) => w.id === id) || wallpapers[0];
