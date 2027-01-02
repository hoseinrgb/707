import { useEffect, useRef } from 'react';
import { images } from '../data/images';
import { Link } from '../lib/router';

export default function Hero() {
  const textRef = useRef(null);
  const jacketRef = useRef(null);

  // 3-layer parallax: the display type drifts slower than the jacket while scrolling
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const y = Math.min(window.scrollY, window.innerHeight);
        if (textRef.current) textRef.current.style.transform = `translate3d(0, ${y * 0.18}px, 0)`;
        if (jacketRef.current) jacketRef.current.style.transform = `translate3d(0, ${y * 0.06}px, 0)`;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="hero" aria-label="SHOP707 — دراپ ۰۱">
      <div className="hero__stage">
        <h1 className="hero__title" ref={textRef}>
          <span className="visually-hidden">SHOP707</span>
          <svg viewBox="0 0 1440 300" aria-hidden="true" focusable="false" dir="ltr">
            <text x="720" y="286" textAnchor="middle" textLength="1404" lengthAdjust="spacingAndGlyphs">
              SHOP707
            </text>
          </svg>
        </h1>

        <div className="hero__jacket" ref={jacketRef}>
          <img src={images.pufferHero} alt="پافر هوددار مشکی زره ۰۱" width="1048" height="1100" fetchpriority="high" />
          <span className="hero__scanner" aria-hidden="true" />
          <div className="hero__collar">
            <p className="hero__collar-text">
              پافر هوددار اورسایز
              <br />
              نایلون مات سه‌لایه
              <br />
              برای سردترین روزهای شهر
            </p>
            <Link to="/shop" className="hero__tag">
              ویژه به ارتش
            </Link>
          </div>
        </div>

        <div className="hero__meta micro" dir="ltr">
          <span className="hero__meta-red">[TYPE: OUTERWEAR]</span>
          <span>[SERIAL: 707-01]</span>
          <span>ARMOR FOR EVERY WINTER</span>
        </div>

        <figure className="hero__thumb hero__thumb--left">
          <img src={images.thumbs[1]} alt="پافر هوددار در کوچه شهری" width="400" height="400" />
        </figure>
        <figure className="hero__thumb hero__thumb--right">
          <img src={images.thumbs[0]} alt="پرتره کلوزآپ با عینک" width="400" height="400" />
        </figure>
      </div>
    </section>
  );
}
