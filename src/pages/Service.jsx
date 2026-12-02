import { Link, useParams } from 'react-router-dom';
import { serviceBySlug, services, servicePath } from '../data/services.js';
import { site, img, imgSize, waLink } from '../site.js';
import { Prices } from '../components/ServiceCard.jsx';
import NotFound from './NotFound.jsx';

export default function Service() {
  const { slug } = useParams();
  const s = serviceBySlug(slug);
  if (!s) return <NotFound />;
  const others = services.filter((x) => x.slug !== s.slug).slice(0, 3);
  return (
    <>
      <section className="section wrap split service">
        <img
          className="rounded"
          src={imgSize(s.img, 768)}
          srcSet={`${imgSize(s.img, 768)} 768w, ${img(s.img)} 1300w`}
          sizes="(max-width: 900px) 100vw, 560px"
          alt={s.img.replace('.webp', '')}
          width="768"
          height="768"
        />
        <div>
          {s.eyebrow && <p className="eyebrow">{s.eyebrow}</p>}
          <h1>{s.title}</h1>
          <Prices prices={s.prices} />
          <div className="btn-row">
            <a className="btn" href={`tel:${site.phone}`}>Book Now</a>
            <a className="btn btn-line" href={waLink()} target="_blank" rel="noopener">What's App</a>
          </div>
          {s.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </section>
      <section className="section wrap">
        <h3 className="title">OUR SPA AND MASSAGE PACKAGES</h3>
        <ul className="pill-list">
          {others.concat(services.filter((x) => x.slug !== s.slug).slice(3)).map((x) => (
            <li key={x.slug}><Link to={servicePath(x.slug)}>{x.title}</Link></li>
          ))}
        </ul>
      </section>
    </>
  );
}
