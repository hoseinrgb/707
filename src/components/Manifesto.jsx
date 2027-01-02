import { images } from '../data/images';

export default function Manifesto() {
  return (
    <section className="manifesto" id="manifesto" aria-labelledby="manifesto-title">
      <figure className="manifesto__thumb">
        <img src={images.thumbs[2]} alt="فیگور خمیده در پافر تیره" width="400" height="400" loading="lazy" />
      </figure>

      <h2 className="visually-hidden" id="manifesto-title">بیانیه SHOP707</h2>
      <p className="manifesto__text">
        ما قواره‌های اورسایز را به بیانیه‌های ساختاریافته تبدیل می‌کنیم که هرگز تکرار نمی‌شوند. هر قطعه با مفهومی خام از پارچه آغاز
        می‌شود و به دور از استریت‌ورهای معمولی برش می‌خورد.
      </p>

      <p className="manifesto__sub">
        طراحی پوشاک زمستانی <span aria-hidden="true">/</span> تولید محدود <span aria-hidden="true">/</span>{' '}
        <span dir="ltr">SHOP707</span>
      </p>
    </section>
  );
}
