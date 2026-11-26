import { useState } from "react";
import { Home, ListMusic, Music2, Pause, Play, SkipBack, SkipForward } from "lucide-react";
import { playlists, spotifyUrl } from "../data/music";

// Music app: playlists and songs. Playing a song opens it on Spotify; no
// audio is hosted on this site.
export default function Music() {
  const [listId, setListId] = useState(null);
  const [nowPlaying, setNowPlaying] = useState(null);
  const list = playlists.find((p) => p.id === listId);

  const play = (song) => {
    setNowPlaying(song);
    window.open(spotifyUrl(song), "_blank", "noopener");
  };

  return (
    <div className="music">
      <div className="music-body">
        <aside className="music-side">
          <button className={`music-link${!listId ? " is-active" : ""}`} onClick={() => setListId(null)}>
            <Home size={15} /> Home
          </button>
          <div className="finder-group">Playlists</div>
          {playlists.map((p) => (
            <button key={p.id} className={`music-link${listId === p.id ? " is-active" : ""}`} onClick={() => setListId(p.id)}>
              <p.Icon className="hi" aria-hidden="true" /> {p.name}
            </button>
          ))}
        </aside>
        <section className="music-main">
          {!list ? (
            <>
              <h2>Playlists</h2>
              <div className="music-grid">
                {playlists.map((p) => (
                  <button key={p.id} className="music-card" onClick={() => setListId(p.id)}>
                    <span className="music-cover" style={{ background: p.color }}>
                      <p.Icon className="hi" aria-hidden="true" />
                    </span>
                    <strong>{p.name}</strong>
                    <small>{p.songs.length} songs</small>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="music-hero">
                <span className="music-cover music-cover--lg" style={{ background: list.color }}>
                  <list.Icon className="hi" aria-hidden="true" />
                </span>
                <div>
                  <small>Playlist</small>
                  <h2>{list.name}</h2>
                  <span>{list.songs.length} songs</span>
                </div>
              </div>
              <div className="music-songs">
                {list.songs.map((s, i) => (
                  <button key={s.title} className="music-song" onClick={() => play(s)}>
                    <span className="music-num">{i + 1}</span>
                    <span className="music-title">{s.title}</span>
                    <span className="music-artist">{s.artist}</span>
                    <Play size={13} className="music-play" />
                  </button>
                ))}
              </div>
            </>
          )}
        </section>
      </div>
      <footer className="music-player">
        <div className="music-controls">
          <SkipBack size={15} />
          {nowPlaying ? <Pause size={17} /> : <Play size={17} />}
          <SkipForward size={15} />
        </div>
        <div className="music-now">
          {nowPlaying ? (
            <>
              <Music2 size={14} /> {nowPlaying.title} · {nowPlaying.artist} <small>(opened on Spotify)</small>
            </>
          ) : (
            <>
              <ListMusic size={14} /> pick a song to start playing
            </>
          )}
        </div>
      </footer>
    </div>
  );
}
