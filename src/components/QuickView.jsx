import { useEffect, useRef, useState } from 'react';
import { CloseIcon, HeartIcon } from './Icons';
import { useStore } from '../context/StoreContext';
import { getProduct } from '../data/products';
import { formatPrice, toFa } from '../lib/format';

export default function QuickView() {
  const { quickView, closeQuickView, addToCart, toggleWishlist, isWished } = useStore();
  const product = quickView ? getProduct(quickView.productId) : null;
  const [size, setSize] = useState(null);
  const [qty, setQty] = useState(1);
  const [imageIndex, setImageIndex] = useState(0);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!product) return undefined;
    setSize(product.sizes[0]);
    setQty(1);
    setImageIndex(0);
    const onKey = (event) => event.key === 'Escape' && closeQuickView();
    window.addEventListener('keydown', onKey);
    closeRef.current?.focus();
    return () => window.removeEventListener('keydown', onKey);
  }, [product, closeQuickView]);

  if (!product) return null;

  const wished = isWished(product.id);

  return (
    <div className="drawer-root">
      <div className="overlay-backdrop" onClick={closeQuickView} aria-hidden="true" />
      <section className="quickview" role="dialog" aria-modal="true" aria-label={`خرید سریع ${product.name}`}>
        <button ref={closeRef} type="button" className="icon-btn quickview__close" onClick={closeQuickView} aria-label="بستن خرید سریع">
          <CloseIcon />
        </button>

        <div className="quickview__media">
          <div className="quickview__stage">
            <img src={product.images[imageIndex]} alt={product.name} />
            <span className="quickview__serial micro" dir="ltr">SERIAL 707 / {product.id.toUpperCase()}</span>
          </div>
          <div className="quickview__thumbs" role="tablist" aria-label="تصاویر محصول">
            {product.images.map((src, index) => (
              <button
                key={src}
                type="button"
                role="tab"
                aria-selected={index === imageIndex}
                aria-label={`تصویر ${toFa(index + 1)}`}
                className={`quickview__thumb${index === imageIndex ? ' is-active' : ''}`}
                onClick={() => setImageIndex(index)}
              >
                <img src={src} alt="" />
              </button>
            ))}
          </div>
        </div>

        <div className="quickview__info">
          <p className="micro micro--fa quickview__line">{product.line}</p>
          <h2 className="quickview__name">{product.name}</h2>
          <p className="quickview__price">
            {formatPrice(product.price)}
            {product.oldPrice && <s className="quickview__old">{formatPrice(product.oldPrice)}</s>}
          </p>
          <p className="quickview__desc">{product.description}</p>

          <fieldset className="quickview__sizes">
            <legend className="micro micro--fa">انتخاب سایز</legend>
            <div className="size-list">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  className={`size-btn${size === s ? ' is-active' : ''}`}
                  aria-pressed={size === s}
                  onClick={() => setSize(s)}
                  dir="ltr"
                >
                  {s}
                </button>
              ))}
            </div>
          </fieldset>

          <dl className="quickview__specs">
            {product.specs.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>

          <div className="quickview__actions">
            <div className="qty" role="group" aria-label="تعداد">
              <button type="button" className="qty__btn" onClick={() => setQty((q) => Math.min(10, q + 1))} aria-label="افزایش تعداد">+</button>
              <span className="qty__value">{toFa(qty)}</span>
              <button type="button" className="qty__btn" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="کاهش تعداد">−</button>
            </div>
            <button type="button" className="btn btn--red quickview__add" onClick={() => addToCart(product.id, size, qty)}>
              افزودن به سبد خرید
            </button>
            <button
              type="button"
              className="icon-btn quickview__wish"
              aria-label={wished ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'}
              aria-pressed={wished}
              onClick={() => toggleWishlist(product.id)}
            >
              <HeartIcon filled={wished} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
