import { useEffect, useState } from 'react';
import Logo from './Logo';
import { BagIcon, CloseIcon, HeartIcon, MenuIcon, SearchIcon, UserIcon } from './Icons';
import { Link, useRouter } from '../lib/router';
import { useStore } from '../context/StoreContext';
import { toFa } from '../lib/format';

const NAV = [
  { to: '/shop', label: 'فروشگاه', match: (p, q) => p === '/shop' && !q.cat },
  { to: '/shop?cat=men', label: 'مردانه', match: (p, q) => p === '/shop' && q.cat === 'men' },
  { to: '/shop?cat=women', label: 'زنانه', match: (p, q) => p === '/shop' && q.cat === 'women' },
  { to: '/about', label: 'درباره ما', match: (p) => p === '/about' },
  { to: '/contact', label: 'تماس', match: (p) => p === '/contact' },
];

export default function Header() {
  const { pathname, query } = useRouter();
  const { count, wishlist, setCartOpen, setSearchOpen } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => setMobileOpen(false), [pathname, query.cat]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKey = (event) => event.key === 'Escape' && setMobileOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  return (
    <header className="header">
      <div className="header__inner">
        <Link to="/" className="header__brand" aria-label="SHOP707 — صفحه اصلی">
          <Logo />
        </Link>

        <nav className="header__nav" aria-label="ناوبری اصلی">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`header__link${item.match(pathname, query) ? ' is-active' : ''}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header__utils">
          <button type="button" className="util" onClick={() => setSearchOpen(true)} aria-label="جستجو">
            <SearchIcon />
            <span className="util__label">جستجو</span>
          </button>
          <Link to="/wishlist" className="util" aria-label={`علاقه‌مندی‌ها (${toFa(wishlist.length)})`}>
            <HeartIcon filled={wishlist.length > 0} />
            <span className="util__label">علاقه‌مندی‌ها</span>
            {wishlist.length > 0 && <span className="util__badge">{toFa(wishlist.length)}</span>}
          </Link>
          <Link to="/account" className="util" aria-label="حساب کاربری">
            <UserIcon />
            <span className="util__label">حساب کاربری</span>
          </Link>
          <button type="button" className="util util--cart" onClick={() => setCartOpen(true)} aria-label={`سبد خرید (${toFa(count)})`}>
            <BagIcon />
            <span className="util__label">سبد خرید</span>
            <span className="util__count">({toFa(count)})</span>
            {count > 0 && <span className="util__badge util__badge--red">{toFa(count)}</span>}
          </button>
        </div>

        <div className="header__mobile-actions">
          <button type="button" className="util util--icon" onClick={() => setCartOpen(true)} aria-label={`سبد خرید (${toFa(count)})`}>
            <BagIcon />
            <span className="util__count">({toFa(count)})</span>
          </button>
          <button
            type="button"
            className="util util--icon"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? 'بستن منو' : 'باز کردن منو'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="header__mobile" aria-label="ناوبری موبایل">
          {NAV.map((item) => (
            <Link key={item.to} to={item.to} className="header__mobile-link">
              {item.label}
            </Link>
          ))}
          <div className="header__mobile-row">
            <button type="button" className="header__mobile-link" onClick={() => { setMobileOpen(false); setSearchOpen(true); }}>
              جستجو
            </button>
            <Link to="/wishlist" className="header__mobile-link">
              علاقه‌مندی‌ها {wishlist.length > 0 ? `(${toFa(wishlist.length)})` : ''}
            </Link>
            <Link to="/account" className="header__mobile-link">حساب کاربری</Link>
          </div>
        </nav>
      )}
    </header>
  );
}
