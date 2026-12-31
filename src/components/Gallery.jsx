import { useEffect, useRef } from 'react';
import { lookbook } from '../data/lookbook';
import { useStore } from '../context/StoreContext';
import { Link } from '../lib/router';

const BASE_SPIN = -60; // panel 2 (index 1) faces the viewer
const FRONT_TILT = -26;
const END_TILT = -4;
const SPIN_RANGE = 70;

export default function Gallery() {
  const { openQuickView } = useStore();
  const sectionRef = useRef(null);
  const ringRef = useRef(null);

  // Scroll-driven curve: the ring spins slightly and straightens as it crosses the viewport
  useEffect(() => {
    const ring = ringRef.current;
    const section = sectionRef.current;
    if (!ring || !section) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = rect.height + vh;
      const progress = Math.min(1, Math.max(0, (vh - rect.top) / total));
      const tilt = FRONT_TILT + (END_TILT - FRONT_TILT) * progress;
      const spin = BASE_SPIN - SPIN_RANGE / 2 + SPIN_RANGE * progress;
      ring.style.setProperty('--tilt', `${tilt.toFixed(2)}deg`);
      ring.style.setProperty('--spin', `${spin.toFixed(2)}deg`);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="gallery" ref={sectionRef} aria-labelledby="gallery-title">
      <p className="section-label gallery__label">
        <span dir="ltr">SECTION 03 — LOOKBOOK / DROP 01</span>
      </p>

      <div className="gallery__stage">
        <div className="gallery__ring" ref={ringRef}>
          {lookbook.map((panel, index) => (
            <article
              className={`panel${index < 3 ? ' panel--front' : ' panel--back'}`}
              key={panel.id}
              style={{ '--i': index }}
            >
              <img src={panel.image} alt={`لوک‌بوک ${panel.title}`} loading="lazy" draggable="false" />
              <span className="panel__tag micro" dir="ltr">{panel.tag}</span>
              <div className="panel__overlay">
                <span className="panel__name">{panel.title}</span>
                <button type="button" className="panel__buy" onClick={() => openQuickView(panel.productId)}>
                  خرید سریع
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="gallery__foot">
        <div className="gallery__heading">
          <h2 className="gallery__title" id="gallery-title">
            دراپ ۰۱:
            <br />
            خرید زره
          </h2>
          <div className="gallery__actions">
            <button type="button" className="btn btn--red" onClick={() => openQuickView('puffer-armor-01')}>
              خرید سریع
            </button>
            <Link to="/shop" className="btn btn--ghost">
              همه قطعات
            </Link>
          </div>
        </div>

        <aside className="gallery__note">
          <Link to="/shop" className="gallery__note-box">
            <span>مجموعه کامل کالکشن</span>
            <span aria-hidden="true" dir="ltr">→</span>
          </Link>
          <p className="micro" dir="ltr">
            THIS CLOUD PANEL, DROP 01, FROM THE AW24 CORE SUITS RTW — 043021, PURE ARMOR.
          </p>
        </aside>
      </div>
    </section>
  );
}
