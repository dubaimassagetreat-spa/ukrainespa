import { gallery } from '../data/gallery.js';
import { img } from '../site.js';

export default function Gallery() {
  return (
    <section className="section">
      <h1 className="title wrap">Gallery</h1>
      <div className="gallery">
        {gallery.map((f) => (
          <a key={f} href={img(f)} target="_blank" rel="noopener">
            <img src={img(f)} alt={f.replace('.webp', '')} loading="lazy" decoding="async" />
          </a>
        ))}
      </div>
    </section>
  );
}
