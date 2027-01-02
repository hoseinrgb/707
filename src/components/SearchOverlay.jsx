import { useEffect, useMemo, useRef, useState } from 'react';
import { CloseIcon, SearchIcon } from './Icons';
import { useStore } from '../context/StoreContext';
import { products } from '../data/products';
import { formatPrice } from '../lib/format';
import { useRouter } from '../lib/router';

const SUGGESTIONS = ['پافر', 'بامبر', 'پارکا', 'پالتو', 'کاپشن', 'دراپ ۰۱'];

export default function SearchOverlay() {
  const { searchOpen, setSearchOpen, openQuickView } = useStore();
  const { navigate } = useRouter();
  const [term, setTerm] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (!searchOpen) return undefined;
    setTerm('');
    const timer = window.setTimeout(() => inputRef.current?.focus(), 30);
    const onKey = (event) => event.key === 'Escape' && setSearchOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
  }, [searchOpen, setSearchOpen]);

  const results = useMemo(() => {
    const q = term.trim();
    if (!q) return [];
    return products.filter((p) => [p.name, p.line, p.short, p.badge ?? '', p.category === 'men' ? 'مردانه' : 'زنانه'].some((field) => field.includes(q)));
  }, [term]);

  if (!searchOpen) return null;

  const submit = (event) => {
    event.preventDefault();
    setSearchOpen(false);
    navigate(`/shop?q=${encodeURIComponent(term.trim())}`);
  };

  return (
    <div className="drawer-root">
      <div className="overlay-backdrop" onClick={() => setSearchOpen(false)} aria-hidden="true" />
      <section className="search-panel" role="dialog" aria-modal="true" aria-label="جستجو">
        <header className="drawer__head">
          <h2 className="drawer__title">جستجو</h2>
          <button type="button" className="icon-btn" onClick={() => setSearchOpen(false)} aria-label="بستن جستجو">
            <CloseIcon />
          </button>
        </header>
        <form className="search-panel__form" onSubmit={submit} role="search">
          <SearchIcon />
          <input
            ref={inputRef}
            className="search-panel__input"
            type="search"
            value={term}
            onChange={(event) => setTerm(event.target.value)}
            placeholder="نام قطعه را بنویسید…"
            aria-label="عبارت جستجو"
          />
          <button type="submit" className="btn btn--ghost search-panel__submit">جستجو</button>
        </form>

        {!term.trim() && (
          <div className="search-panel__hints">
            <span className="micro micro--fa">پیشنهاد:</span>
            {SUGGESTIONS.map((word) => (
              <button key={word} type="button" className="chip" onClick={() => setTerm(word)}>
                {word}
              </button>
            ))}
          </div>
        )}

        {term.trim() && (
          <ul className="search-results">
            {results.length === 0 && <li className="search-results__empty">نتیجه‌ای برای «{term.trim()}» پیدا نشد.</li>}
            {results.map((product) => (
              <li key={product.id}>
                <button type="button" className="search-result" onClick={() => openQuickView(product.id)}>
                  <img src={product.images[0]} alt="" width="48" height="60" />
                  <span className="search-result__body">
                    <span className="search-result__name">{product.name}</span>
                    <span className="micro micro--fa">{product.line}</span>
                  </span>
                  <span className="search-result__price">{formatPrice(product.price)}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
