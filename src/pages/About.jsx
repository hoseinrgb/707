import { images } from '../data/images';
import { Link } from '../lib/router';

const PRINCIPLES = [
  { n: '۰۱', title: 'قواره پیش از تزئین', text: 'هر قطعه از حجم و ساختار شروع می‌شود؛ جزئیات فقط جایی اضافه می‌شوند که ساختار به آن نیاز داشته باشد.' },
  { n: '۰۲', title: 'تولید محدود', text: 'هر دراپ در تعداد کم تولید می‌شود و پس از پایان، دیگر تکرار نمی‌شود.' },
  { n: '۰۳', title: 'پارچه فنی', text: 'نایلون‌های مات سنگین، فانل فشرده و نخ پشمی؛ انتخاب‌شده برای سرمای واقعی شهر.' },
];

export default function About() {
  return (
    <section className="page about" aria-labelledby="about-title">
      <header className="page__head">
        <p className="section-label" dir="ltr">SECTION — ABOUT / SHOP707</p>
        <h1 className="page__title" id="about-title">درباره ما</h1>
        <p className="page__lead">
          SHOP707 یک لیبل پوشاک زمستانی است که قواره‌های اورسایز را به بیانیه‌های ساختاریافته تبدیل می‌کند. ما به‌جای استریت‌ور معمولی، زره
          می‌سازیم.
        </p>
      </header>

      <div className="about__grid">
        <figure className="about__figure">
          <img src={images.look[4]} alt="فیگور در استودیو با پافر تیره" loading="lazy" />
        </figure>
        <div className="about__body">
          <p>
            هر قطعه با مفهومی خام از پارچه آغاز می‌شود. برش‌ها روی بدن آزمایش می‌شوند تا حجم‌ها در حرکت هم ساختار خود را نگه دارند. نتیجه،
            قطعاتی است که هرگز تکرار نمی‌شوند.
          </p>
          <p>
            دراپ ۰۱ با تمرکز بر پافر هوددار، بامبر اورسایز و پارکای بلند ساخته شده است؛ سه حجم متفاوت از یک ایده: پوشاک زمستانی به‌عنوان
            ساختار.
          </p>
          <Link to="/shop" className="btn btn--red">مشاهده دراپ ۰۱</Link>
        </div>
      </div>

      <ul className="principles">
        {PRINCIPLES.map((item) => (
          <li key={item.n} className="principle">
            <span className="principle__n micro" dir="ltr">{item.n}</span>
            <h2 className="principle__title">{item.title}</h2>
            <p className="principle__text">{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
