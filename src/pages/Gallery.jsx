import { gallery } from '../data/gallery.js';
import { img } from '../site.js';

export default function Gallery() {
  return (
    <section className="section">
      <h1 className="title wrap">Gallery</h1>
      <div className="gallery">
        {gallery.map((f, i) => (
          <a key={f} href={img(f)} target="_blank" rel="noopener">
            <img src={img(f.replace('.webp', '-g600.webp'))} srcSet={`${img(f.replace('.webp', '-g360.webp'))} 360w, ${img(f.replace('.webp', '-g600.webp'))} 600w`} sizes="(max-width: 600px) 50vw, (max-width: 900px) 33vw, 25vw" width="600" height="600" alt={f.replace('.webp', '')} loading={i < 4 ? 'eager' : 'lazy'} fetchpriority={i < 2 ? 'high' : undefined} decoding={i < 4 ? 'sync' : 'async'} />
          </a>
        ))}
      </div>
    </section>
  );
}
