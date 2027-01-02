import { Crosshair } from './Icons';
import { images } from '../data/images';
import { useStore } from '../context/StoreContext';

export default function ArmorShowcase() {
  const { openQuickView } = useStore();

  return (
    <section className="armor" id="drop-01" aria-labelledby="armor-title">
      <Crosshair className="armor__cross armor__cross--tl" />
      <Crosshair className="armor__cross armor__cross--tr" />
      <Crosshair className="armor__cross armor__cross--br" />

      <h2 className="armor__title" id="armor-title">
        ما برای هر زمستان
        <br />
        زره می‌سازیم.
      </h2>

      <div className="armor__stage">
        <span className="armor__coord micro" dir="ltr" aria-hidden="true">
          [ X:07.07 — Y:01.00 ]
        </span>

        <figure className="armor__jacket">
          <img src={images.pufferArmor} alt="پافر زره ۰۱ — نمای کامل" width="746" height="800" loading="lazy" />
          <button
            type="button"
            className="hotspot"
            onClick={() => openQuickView('puffer-armor-01')}
            aria-label="مشخصات و خرید پافر زره ۰۱"
          >
            <span className="hotspot__dot" aria-hidden="true" />
            <span className="hotspot__label">مشاهده مشخصات</span>
          </button>
        </figure>

        <div className="armor__badge">
          <span className="tag">دراپ ۰۱</span>
          <p className="armor__badge-text">حجم‌های ساختاریافته</p>
          <span className="armor__badge-rule" aria-hidden="true" />
        </div>
      </div>

      <p className="armor__micro armor__micro--left micro" dir="ltr">
        DESIGNED FOR THE COLDEST DAYS — DURABILITY, COMFORT &amp; SOLIDARITY.
      </p>
      <p className="armor__micro armor__micro--right micro micro--fa">
        بخش ۰۲ / زره زمستانی
      </p>
    </section>
  );
}
