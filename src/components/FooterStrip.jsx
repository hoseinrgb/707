import { stripThumbs } from '../data/lookbook';
import { Crosshair } from './Icons';
import { Link } from '../lib/router';
import { toFa } from '../lib/format';

export default function FooterStrip() {
  return (
    <footer className="footer" aria-label="پابرگ SHOP707">
      <ul className="footer__strip">
        {stripThumbs.map((thumb, index) => (
          <li key={thumb.src} className={`footer__cell footer__cell--${index + 1}`}>
            <img src={thumb.src} alt={thumb.alt} width="400" height="400" loading="lazy" />
          </li>
        ))}
      </ul>

      <div className="footer__bar">
        <span className="micro" dir="ltr">© {toFa(1404)} SHOP707 — ALL RIGHTS RESERVED</span>
        <nav className="footer__links" aria-label="ناوبری پابرگ">
          <Link to="/shop">فروشگاه</Link>
          <Link to="/about">درباره ما</Link>
          <Link to="/contact">تماس</Link>
        </nav>
        <a href="#top" className="footer__top" aria-label="بازگشت به بالای صفحه">
          <Crosshair size={18} />
          <span>بالا</span>
        </a>
      </div>
    </footer>
  );
}
