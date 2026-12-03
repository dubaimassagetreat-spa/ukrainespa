// One-off helper: downloads the media used by the site from the old
// WordPress install into public/wp-content/uploads/, keeping the same paths.
import fs from 'node:fs';
import path from 'node:path';
import { services } from '../src/data/services.js';
import { gallery } from '../src/data/gallery.js';

const base = 'https://ukrainespa.ae/wp-content/uploads/2025/08/';
const out = 'public/wp-content/uploads/2025/08/';
const sized = (f, s) => f.replace(/\.webp$/, `-${s}x${s}.webp`);

const files = new Set([
  'elixirspa_logo_600.png', 'cropped-elixir_favicon.png', 'elixirspa_logo_bg.png',
  'elixirspa-fallback.webp', 'elixirspa_cerificate.png', 'bc_elixir_face_copy_.jpg.webp',
  'special_combo_elixirspa.webp', sized('special_combo_elixirspa.webp', 1024),
  ...gallery,
]);
for (const s of services) [s.img, sized(s.img, 370), sized(s.img, 768)].forEach((f) => files.add(f));

fs.mkdirSync(out, { recursive: true });
let failed = 0;
for (const f of files) {
  const res = await fetch(base + f, { headers: { 'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36' } });
  const type = res.headers.get('content-type') || '';
  if (!res.ok || !type.startsWith('image/')) {
    failed++;
    console.log(`FAIL ${res.status} ${type} ${f}`);
    continue;
  }
  fs.writeFileSync(path.join(out, f), Buffer.from(await res.arrayBuffer()));
}
console.log(`Downloaded ${files.size - failed} of ${files.size} files, ${failed} failed.`);
