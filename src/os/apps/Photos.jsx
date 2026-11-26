import { useState } from "react";
import { Camera, ChevronLeft, ChevronRight, Images, X } from "lucide-react";
import { photoSrc, photos } from "../../data/photos";

export default function Photos() {
  const [open, setOpen] = useState(null);
  const step = (d) => setOpen((i) => (i + d + photos.length) % photos.length);

  return (
    <div className="photos">
      <aside className="photos-side">
        <div className="finder-group">Photos</div>
        <button className="finder-link is-active">
          <Images size={15} aria-hidden="true" /> Library
        </button>
      </aside>
      <section className="photos-main">
        <div className="photos-head">
          <h2>Library</h2>
          <span>{photos.length} photos</span>
        </div>
        <div className="photos-grid">
          {photos.map((p, i) => (
            <button key={p.caption} className="photo-tile" onClick={() => setOpen(i)} aria-label={p.caption}>
              {photoSrc(p) ? (
                <img src={photoSrc(p)} alt={p.caption} loading="lazy" />
              ) : (
                <span className="photo-ph">
                  <Camera size={22} aria-hidden="true" />
                  <small>{p.caption}</small>
                </span>
              )}
            </button>
          ))}
        </div>
      </section>
      {open !== null && (
        <div className="photo-view" onClick={() => setOpen(null)}>
          <button className="photo-x" onClick={() => setOpen(null)} aria-label="Close">
            <X size={18} />
          </button>
          <button className="photo-nav photo-prev" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous">
            <ChevronLeft size={22} />
          </button>
          <figure onClick={(e) => e.stopPropagation()}>
            {photoSrc(photos[open]) ? (
              <img src={photoSrc(photos[open])} alt={photos[open].caption} />
            ) : (
              <span className="photo-ph photo-ph--big">
                <Camera size={40} aria-hidden="true" />
              </span>
            )}
            <figcaption>{photos[open].caption}</figcaption>
          </figure>
          <button className="photo-nav photo-next" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next">
            <ChevronRight size={22} />
          </button>
        </div>
      )}
    </div>
  );
}
