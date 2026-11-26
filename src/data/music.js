import { BugAntIcon, LightBulbIcon, RocketLaunchIcon, SunIcon } from "@heroicons/react/24/outline";
// Music app content. PLACEHOLDER playlists: replace the songs with what
// you actually listen to. Clicking a song opens a Spotify search for it.
export const playlists = [
  {
    id: "deep-work",
    name: "deep work",
    Icon: LightBulbIcon,
    color: "linear-gradient(135deg,#5b6cff,#a855f7)",
    songs: [
      { title: "Experience", artist: "Ludovico Einaudi" },
      { title: "Time", artist: "Hans Zimmer" },
      { title: "Nuvole Bianche", artist: "Ludovico Einaudi" },
      { title: "Weightless", artist: "Marconi Union" },
    ],
  },
  {
    id: "debugging-2am",
    name: "debugging at 2am",
    Icon: BugAntIcon,
    color: "linear-gradient(135deg,#0f172a,#334155)",
    songs: [
      { title: "Midnight City", artist: "M83" },
      { title: "Nightcall", artist: "Kavinsky" },
      { title: "Intro", artist: "The xx" },
      { title: "Resonance", artist: "HOME" },
    ],
  },
  {
    id: "ship-it",
    name: "ship it",
    Icon: RocketLaunchIcon,
    color: "linear-gradient(135deg,#f97316,#ef4444)",
    songs: [
      { title: "Lose Yourself", artist: "Eminem" },
      { title: "Believer", artist: "Imagine Dragons" },
      { title: "Can't Hold Us", artist: "Macklemore & Ryan Lewis" },
      { title: "Stronger", artist: "Kanye West" },
    ],
  },
  {
    id: "long-drive",
    name: "long drive",
    Icon: SunIcon,
    color: "linear-gradient(135deg,#f59e0b,#ec4899)",
    songs: [
      { title: "Kun Faya Kun", artist: "A.R. Rahman" },
      { title: "Iktara", artist: "Amit Trivedi" },
      { title: "Ilahi", artist: "Pritam" },
      { title: "Safarnama", artist: "A.R. Rahman" },
    ],
  },
];

export const spotifyUrl = (song) =>
  `https://open.spotify.com/search/${encodeURIComponent(`${song.title} ${song.artist}`)}`;
