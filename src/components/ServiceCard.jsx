import { Link } from 'react-router-dom';
import { servicePath } from '../data/services.js';
import { img, imgSize } from '../site.js';

export function Prices({ prices }) {
  return (
    <div className="price-block">
      {prices.map((p) => (
        <div className="price-row" key={p.time}>
          <span className="price-time">{p.time}</span>
          <span className="price-value">{p.price}</span>
          {p.note && <span className="price-note">{p.note}</span>}
        </div>
      ))}
    </div>
  );
}

export default function ServiceCard({ s }) {
  const to = servicePath(s.slug);
  return (
    <article className="card">
      <Link to={to} className="card-img" aria-hidden="true" tabIndex={-1}>
        <img
          src={imgSize(s.img, 370)}
          srcSet={`${imgSize(s.img, 370)} 370w, ${imgSize(s.img, 768)} 768w, ${img(s.img)} 1300w`}
          sizes="(max-width: 600px) 100vw, 370px"
          alt={s.img.replace('.webp', '')}
          width="370"
          height="370"
          loading="lazy"
          decoding="async"
        />
      </Link>
      <h4><Link to={to}>{s.title}</Link></h4>
      <Prices prices={s.prices} />
      {s.short && <p className="card-desc">{s.short}</p>}
    </article>
  );
}
