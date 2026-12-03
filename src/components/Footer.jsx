import { Link } from 'react-router-dom';
import { site } from '../site.js';

const colA = [
  ['Tension Relaxation Massage', '/services/tension-relaxation-massage/'],
  ['Essential Oil Aroma Massage', '/services/oil_aroma_massage_in_dubai/'],
  ['Hot Stone Enjoyment Massage', '/services/hot_stone_massage_in_dubai/'],
  ['Deep Muscle Relaxation Massage', '/services/relaxation_massage_in_dubai/'],
  ['Thai Tranquility Therapy', '/services/thai-tranquility-therapy/'],
  ['Double Relaxation Massage', '/services/four_hands_massage_in_dubai/'],
];
const colB = [
  ['Izil Diamond Mineralizing Facial', '/services/izil-diamond-mineralizing-facial/'],
  ['Indulgences For Two', '/services/indulgence-for-two/'],
  ['Waxing Packages', '/services/waxing-packages/'],
  ['Signature Bamboo Fusion Massage', '/services/bamboo-massage-dubai/'],
  ['Six Hands Massage', '/services/six-hands-massage/'],
  ['Traditional Thai Stretching Massage', '/services/traditional_thai_massage_in_dubai/'],
];
const List = ({ items }) => (
  <ul>
    {items.map(([t, to]) => (
      <li key={to}><Link to={to}>{t}</Link></li>
    ))}
  </ul>
);

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <img className="footer-logo" src={site.logoWeb} alt="elixirspa_logo" width="360" height="120" loading="lazy" />
          <div className="socials">
            <a href={site.facebook} target="_blank" rel="nofollow noopener">Facebook</a>
            <a href={site.instagram} target="_blank" rel="nofollow noopener">Instagram</a>
            <a href={site.telegram} target="_blank" rel="nofollow noopener">Telegram</a>
          </div>
        </div>
        <div>
          <p className="footer-h">Quick Links</p>
          <List
            items={[
              ['Home', '/'],
              ['About Us', '/#about'],
              ['Services', '/#services'],
              ['Therapists', '/#therapists'],
              ['Gallery', '/gallery/'],
              ['Cookie Policy', '/cookie-policy/'],
              ['Privacy Policy', '/privacy-policy/'],
              ['Terms of Use', '/terms-of-use/'],
            ]}
          />
        </div>
        <div>
          <p className="footer-h">Massages</p>
          <List items={colA} />
        </div>
        <div>
          <p className="footer-h">Massages</p>
          <List items={colB} />
        </div>
      </div>
      <p className="copyright">
        Elixir. Ukrainian Massage &amp; SPA © {new Date().getFullYear()}. All Rights Reserved.
      </p>
    </footer>
  );
}
