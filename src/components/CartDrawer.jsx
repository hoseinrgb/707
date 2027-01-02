import { useEffect, useRef, useState } from 'react';
import { CloseIcon } from './Icons';
import { useStore } from '../context/StoreContext';
import { formatPrice, toFa } from '../lib/format';
import { Link } from '../lib/router';

export default function CartDrawer() {
  const { cartOpen, setCartOpen, items, count, subtotal, setQty, removeItem } = useStore();
  const panelRef = useRef(null);
  const [checkoutNote, setCheckoutNote] = useState(false);

  useEffect(() => {
    if (!cartOpen) {
      setCheckoutNote(false);
      return undefined;
    }
    const onKey = (event) => event.key === 'Escape' && setCartOpen(false);
    window.addEventListener('keydown', onKey);
    panelRef.current?.focus();
    return () => window.removeEventListener('keydown', onKey);
  }, [cartOpen, setCartOpen]);

  if (!cartOpen) return null;

  return (
    <div className="drawer-root">
      <div className="overlay-backdrop" onClick={() => setCartOpen(false)} aria-hidden="true" />
      <aside className="drawer" role="dialog" aria-modal="true" aria-label="سبد خرید" ref={panelRef} tabIndex={-1}>
        <header className="drawer__head">
          <h2 className="drawer__title">
            سبد خرید <span className="micro" dir="ltr">[{toFa(count).padStart(1, '۰')} ITEMS]</span>
          </h2>
          <button type="button" className="icon-btn" onClick={() => setCartOpen(false)} aria-label="بستن سبد خرید">
            <CloseIcon />
          </button>
        </header>

        {items.length === 0 ? (
          <div className="drawer__empty">
            <p className="drawer__empty-title">سبد خرید خالی است.</p>
            <p className="micro micro--fa">هنوز هیچ زره‌ای انتخاب نکرده‌اید.</p>
            <Link to="/shop" className="btn" onClick={() => setCartOpen(false)}>
              رفتن به فروشگاه
            </Link>
          </div>
        ) : (
          <>
            <ul className="drawer__list">
              {items.map((item) => (
                <li className="cart-item" key={`${item.id}-${item.size}`}>
                  <img className="cart-item__img" src={item.product.images[0]} alt={item.product.name} width="84" height="104" />
                  <div className="cart-item__body">
                    <p className="cart-item__name">{item.product.name}</p>
                    <p className="micro micro--fa cart-item__meta">
                      سایز {item.size} / {item.product.line}
                    </p>
                    <p className="cart-item__price">{formatPrice(item.product.price * item.qty)}</p>
                    <div className="cart-item__controls">
                      <div className="qty" role="group" aria-label={`تعداد ${item.product.name}`}>
                        <button
                          type="button"
                          className="qty__btn"
                          onClick={() => setQty(item.id, item.size, item.qty + 1)}
                          aria-label="افزایش تعداد"
                          disabled={item.qty >= 10}
                        >
                          +
                        </button>
                        <span className="qty__value" aria-live="polite">{toFa(item.qty)}</span>
                        <button
                          type="button"
                          className="qty__btn"
                          onClick={() => setQty(item.id, item.size, item.qty - 1)}
                          aria-label="کاهش تعداد"
                        >
                          −
                        </button>
                      </div>
                      <button type="button" className="cart-item__remove" onClick={() => removeItem(item.id, item.size)}>
                        حذف
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <footer className="drawer__foot">
              <div className="drawer__row">
                <span className="micro micro--fa">جمع جزء</span>
                <strong className="drawer__total">{formatPrice(subtotal)}</strong>
              </div>
              <p className="micro micro--fa drawer__ship">ارسال رایگان برای سفارش‌های بالای ۵٬۰۰۰٬۰۰۰ تومان</p>
              <button type="button" className="btn btn--red drawer__checkout" onClick={() => setCheckoutNote(true)}>
                ادامه به پرداخت
              </button>
              {checkoutNote && (
                <p className="drawer__note" role="status">
                  پرداخت آنلاین به‌زودی فعال می‌شود. سبد شما ذخیره شده است.
                </p>
              )}
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
