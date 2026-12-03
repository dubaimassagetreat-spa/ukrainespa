import { site } from './site.js';
import { services, serviceBySlug, servicePath } from './data/services.js';
import { legal } from './data/legal.js';

const norm = (p) => {
  let path = p.split('?')[0].split('#')[0];
  if (!path.endsWith('/')) path += '/';
  return path;
};

// Every URL of the site, used for prerendering and the sitemap.
export const routes = [
  '/',
  '/gallery/',
  '/contact-us/',
  '/privacy-policy/',
  '/terms-of-use/',
  '/cookie-policy/',
  ...services.map((s) => servicePath(s.slug)),
];

export function getMeta(pathname) {
  const path = norm(pathname);
  const base = { canonical: site.url + path, image: site.url + site.ogImage, noindex: false };

  if (path === '/') return { ...base, title: site.name, description: site.description };
  if (path === '/gallery/')
    return {
      ...base,
      title: 'Ukraine Spa Gallery | Explore Our Luxurious Retreats',
      description:
        'Explore our captivating gallery to see the luxurious ambiance and serene spaces of Ukraine Spa. Visualize your next relaxation escape.',
    };
  if (path === '/contact-us/')
    return {
      ...base,
      title: `Contact Us - ${site.name}`,
      description:
        'Get in touch with us for bookings, inquiries, or any assistance. Our team is here to provide you with a relaxing and comfortable experience.',
    };

  const legalKey = path.replace(/\//g, '');
  if (legal[legalKey]) return { ...base, title: legal[legalKey].seoTitle, description: legal[legalKey].seoDesc };

  const m = path.match(/^\/services\/([^/]+)\/$/);
  const s = m && serviceBySlug(m[1]);
  if (s)
    return {
      ...base,
      title: s.seoTitle,
      description: s.seoDesc,
      image: site.url + site.uploads + s.img,
    };

  return { ...base, title: `Page not found - ${site.name}`, description: '', noindex: true };
}

const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export function headTags(pathname) {
  const m = getMeta(pathname);
  const tags = [
    `<title>${esc(m.title)}</title>`,
    m.description && `<meta name="description" content="${esc(m.description)}" />`,
    m.noindex ? `<meta name="robots" content="noindex, follow" />` : `<link rel="canonical" href="${m.canonical}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:type" content="${norm(pathname) === '/' ? 'website' : 'article'}" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    m.description && `<meta property="og:description" content="${esc(m.description)}" />`,
    `<meta property="og:url" content="${m.canonical}" />`,
    `<meta property="og:site_name" content="${esc(site.name)}" />`,
    `<meta property="og:image" content="${m.image}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ].filter(Boolean);

  if (norm(pathname) === '/') {
    tags.push(`<link rel="preload" as="image" href="/wp-content/uploads/2025/08/elixirspa-fallback-1280.webp" imagesrcset="/wp-content/uploads/2025/08/elixirspa-fallback-800.webp 800w, /wp-content/uploads/2025/08/elixirspa-fallback-1280.webp 1280w, /wp-content/uploads/2025/08/elixirspa-fallback.webp 1928w" imagesizes="100vw" fetchpriority="high" />`);
    const ld = {
      '@context': 'https://schema.org',
      '@type': 'DaySpa',
      name: site.brand,
      url: site.url + '/',
      image: site.url + site.ogImage,
      logo: site.url + site.logo,
      telephone: site.phone,
      email: site.email,
      priceRange: 'AED 525 - AED 3500',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Hilton Dubai Al Habtoor City, Sheikh Zayed Road, Business Bay',
        addressLocality: 'Dubai',
        addressCountry: 'AE',
      },
      geo: { '@type': 'GeoCoordinates', latitude: 25.1844955, longitude: 55.2552572 },
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '10:00',
        closes: '03:00',
      },
      sameAs: [site.facebook, site.instagram, site.telegram],
    };
    tags.push(`<script type="application/ld+json">${JSON.stringify(ld)}</script>`);
  }
  return tags.join('\n    ');
}
