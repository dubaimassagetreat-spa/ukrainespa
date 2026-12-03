import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { site, waLink } from '../site.js';
import { services, servicePath } from '../data/services.js';

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();
  useEffect(() => setOpen(false), [pathname, hash]);

  return (
    <header className="header">
      <div className="topbar">
        <div className="wrap topbar-in">
          <a href={site.mapLink} target="_blank" rel="noopener">
            {site.address}
          </a>
          <span>Open {site.hours}</span>
        </div>
      </div>
      <div className="wrap nav-in">
        <Link to="/" className="logo">
          <img src={site.logoWeb} alt={site.name} width="360" height="120" fetchpriority="high" />
        </Link>
        <nav className={open ? 'nav open' : 'nav'}>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/#about">About Us</Link></li>
            <li className="has-sub">
              <Link to="/#services">Services</Link>
              <ul className="sub">
                {services.map((s) => (
                  <li key={s.slug}><Link to={servicePath(s.slug)}>{s.title}</Link></li>
                ))}
              </ul>
            </li>
            <li><Link to="/#therapists">Therapists</Link></li>
            <li><Link to="/gallery/">Gallery</Link></li>
            <li><Link to="/#contacts">Contacts</Link></li>
          </ul>
        </nav>
        <div className="nav-cta">
          <a className="nav-phone" href={`tel:${site.phone}`} rel="nofollow">{site.phoneDisplay}</a>
          <a className="btn btn-sm" href={waLink()} target="_blank" rel="nofollow noopener">WhatsApp</a>
          <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  );
}
