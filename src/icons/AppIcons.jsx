// Original macOS-style app icons (hand-drawn SVG, not Apple artwork).
// Each icon is a 100×100 squircle tile with its own glyph.
import { useId } from "react";

const SQUIRCLE =
  "M50 4C14 4 4 14 4 50s10 46 46 46 46-10 46-46S86 4 50 4Z";

function Tile({ children, from, to, stroke = "rgba(0,0,0,.18)" }) {
  const id = useId();
  return (
    <svg viewBox="0 0 100 100" className="mac-icon" aria-hidden="true">
      <defs>
        <linearGradient id={`g${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={from} />
          <stop offset="1" stopColor={to} />
        </linearGradient>
        <clipPath id={`c${id}`}>
          <path d={SQUIRCLE} />
        </clipPath>
      </defs>
      <path d={SQUIRCLE} fill={`url(#g${id})`} stroke={stroke} strokeWidth="0.8" />
      <g clipPath={`url(#c${id})`}>{children}</g>
    </svg>
  );
}

export const FinderIcon = () => (
  <Tile from="#7fd3ff" to="#1a7cf5">
    <path d="M50 4H96V96H50C55 80 44 64 52 50 44 36 56 20 50 4Z" fill="#e9f4ff" />
    <path d="M50 4C56 20 44 36 52 50 44 64 55 80 50 96" fill="none" stroke="#123a6b" strokeWidth="3" />
    <rect x="30" y="34" width="5" height="12" rx="2.5" fill="#123a6b" />
    <rect x="66" y="34" width="5" height="12" rx="2.5" fill="#123a6b" />
    <path d="M26 66C38 76 62 76 74 66" fill="none" stroke="#123a6b" strokeWidth="3.5" strokeLinecap="round" />
  </Tile>
);

export const NotesIcon = () => (
  <Tile from="#ffffff" to="#f1f1f1">
    <rect x="0" y="0" width="100" height="27" fill="#ffd52e" />
    <rect x="0" y="27" width="100" height="2" fill="#e0b400" />
    {[42, 54, 66, 78].map((y) => (
      <rect key={y} x="14" y={y} width="72" height="1.6" fill="#d8d8d8" />
    ))}
    <circle cx="20" cy="14" r="2.2" fill="#c99600" />
    <circle cx="30" cy="14" r="2.2" fill="#c99600" />
  </Tile>
);

export const ClaudeIcon = () => (
  <Tile from="#e2896a" to="#c55f3c">
    <g transform="translate(50 50)" fill="#fff8f2">
      {Array.from({ length: 10 }).map((_, i) => (
        <rect key={i} x="-3" y="-30" width="6" height="26" rx="3" transform={`rotate(${i * 36})`} />
      ))}
    </g>
  </Tile>
);

export const LinkedInIcon = () => (
  <Tile from="#2f8fff" to="#0a66c2">
    <rect x="24" y="42" width="11" height="34" rx="2" fill="#fff" />
    <circle cx="29.5" cy="29" r="6.5" fill="#fff" />
    <path d="M44 42h10.5v5c2-3.6 6-5.8 11-5.8 8.6 0 11.5 5.4 11.5 13.6V76H66V58c0-4.4-1.2-7.2-5-7.2-4.2 0-6 3-6 7.6V76H44Z" fill="#fff" />
  </Tile>
);

export const MessagesIcon = () => (
  <Tile from="#7cf088" to="#1fbf3a">
    <path d="M50 22c-19 0-33 11.6-33 26 0 8.2 4.6 15.4 11.8 20.2-.8 5-3.6 9-7.4 11.6 7.2.4 13.4-2 17.4-5.8 3.6 1 7.2 1.4 11.2 1.4 19 0 33-11.6 33-26S69 22 50 22Z" fill="#fff" />
  </Tile>
);

export const PhotosIcon = () => (
  <Tile from="#ffffff" to="#f2f2f2">
    <g transform="translate(50 50)" style={{ mixBlendMode: "multiply" }}>
      {["#ff9f0a", "#ffd60a", "#a3d955", "#34c759", "#32ade6", "#5e5ce6", "#bf5af2", "#ff375f"].map((c, i) => (
        <ellipse key={c} cx="0" cy="-17" rx="10" ry="17" fill={c} opacity="0.85" transform={`rotate(${i * 45})`} />
      ))}
    </g>
  </Tile>
);

export const MusicIcon = () => (
  <Tile from="#ff6b81" to="#f72d4c">
    <path d="M40 30 70 24V62a8 8 0 1 1-5-7.4V36L45 40V68a8 8 0 1 1-5-7.4Z" fill="#fff" />
  </Tile>
);

export const TerminalIcon = () => (
  <Tile from="#4a4a4e" to="#141416">
    <rect x="12" y="14" width="76" height="72" rx="8" fill="#0c0c0e" stroke="#5a5a5e" strokeWidth="1.5" />
    <path d="M24 38 36 48 24 58" fill="none" stroke="#e6e6e6" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="42" y="56" width="18" height="4.5" rx="2" fill="#e6e6e6" />
  </Tile>
);

export const SettingsIcon = () => (
  <Tile from="#d4d4d8" to="#8e8e93">
    <g transform="translate(50 50)" fill="#4a4a4f">
      {Array.from({ length: 12 }).map((_, i) => (
        <rect key={i} x="-4" y="-36" width="8" height="12" rx="2" transform={`rotate(${i * 30})`} />
      ))}
      <circle r="26" />
      <circle r="17" fill="#b8b8bd" />
      <circle r="8" fill="#4a4a4f" />
    </g>
  </Tile>
);

export const TrashIcon = () => (
  <svg viewBox="0 0 100 100" className="mac-icon" aria-hidden="true">
    <defs>
      <linearGradient id="trash-g" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="rgba(255,255,255,.85)" />
        <stop offset="1" stopColor="rgba(220,225,235,.55)" />
      </linearGradient>
    </defs>
    <path d="M22 22h56l-6 70H28Z" fill="url(#trash-g)" stroke="rgba(0,0,0,.25)" strokeWidth="1" />
    <ellipse cx="50" cy="22" rx="28" ry="5" fill="rgba(255,255,255,.9)" stroke="rgba(0,0,0,.25)" />
    {[36, 50, 64].map((x) => (
      <path key={x} d={`M${x} 32 ${x + (x - 50) * 0.12} 86`} stroke="rgba(0,0,0,.18)" strokeWidth="2" />
    ))}
  </svg>
);

export const TextEditIcon = () => (
  <Tile from="#ffffff" to="#e9e9ee">
    <rect x="22" y="14" width="56" height="72" rx="4" fill="#fff" stroke="#c7c7cc" />
    {[28, 36, 44, 52, 60].map((y) => (
      <rect key={y} x="30" y={y} width={y === 60 ? 24 : 40} height="2.4" rx="1" fill="#b0b0b5" />
    ))}
    <path d="M62 78 82 48l6 4-20 30-8 3Z" fill="#ffb340" stroke="#a86b00" strokeWidth="1" />
  </Tile>
);

export const PreviewIcon = () => (
  <Tile from="#f5f5f7" to="#d1d1d6">
    <rect x="18" y="20" width="50" height="40" rx="4" fill="#5ac8fa" />
    <path d="M18 52 34 38 46 48 54 42 68 54V56a4 4 0 0 1-4 4H22a4 4 0 0 1-4-4Z" fill="#34c759" />
    <circle cx="60" cy="62" r="16" fill="rgba(255,255,255,.6)" stroke="#636366" strokeWidth="5" />
    <path d="M71 73 84 86" stroke="#636366" strokeWidth="7" strokeLinecap="round" />
  </Tile>
);

export const MailIcon = () => (
  <Tile from="#6cc4ff" to="#0a7aff">
    <rect x="16" y="28" width="68" height="46" rx="5" fill="#fff" />
    <path d="M17 31 50 56 83 31" fill="none" stroke="#0a7aff" strokeWidth="3.5" strokeLinejoin="round" />
  </Tile>
);

export const FolderIcon = ({ className = "" }) => (
  <svg viewBox="0 0 100 80" className={`mac-folder ${className}`} aria-hidden="true">
    <path d="M6 14a6 6 0 0 1 6-6h24l8 8h44a6 6 0 0 1 6 6v4H6Z" fill="#5fb3ff" />
    <path d="M6 22h88v48a6 6 0 0 1-6 6H12a6 6 0 0 1-6-6Z" fill="#8ccbff" />
    <path d="M6 22h88v4H6Z" fill="#b5ddff" />
  </svg>
);

// Original monogram used where macOS would show its logo.
export const SystemLogo = ({ size = 14 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
    <path d="M12 2 21 21h-4.2l-1.6-3.6H8.8L7.2 21H3Zm0 6.2-2.3 5.6h4.6Z" fill="currentColor" />
  </svg>
);

// iPhone-style Files icon: a blue folder on a white tile (used on the phone).
export const FilesIcon = () => (
  <Tile from="#ffffff" to="#eef1f6">
    <path d="M20 34c0-4 3-7 7-7h14c2.4 0 4 1 5.4 2.8L50 34h23c4 0 7 3 7 7v28c0 4-3 7-7 7H27c-4 0-7-3-7-7Z" fill="#1d8cf8" />
    <path d="M20 44c0-4 3-7 7-7h46c4 0 7 3 7 7v25c0 4-3 7-7 7H27c-4 0-7-3-7-7Z" fill="#4cb0ff" />
  </Tile>
);
