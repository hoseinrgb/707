import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { Link, useRouter } from '../lib/router';
import { toFa } from '../lib/format';

const TABS = [
  { key: '', label: 'همه', to: '/shop' },
  { key: 'men', label: 'مردانه', to: '/shop?cat=men' },
  { key: 'women', label: 'زنانه', to: '/shop?cat=women' },
];

export default function Shop() {
  const { query } = useRouter();
  const cat = query.cat ?? '';
  const q = (query.q ?? '').trim();

  const list = products.filter((product) => {
    const catOk = !cat || product.category === cat;
    const qOk = !q || [product.name, product.line, product.short].some((field) => field.includes(q));
    return catOk && qOk;
  });

  return (
    <section className="page shop" aria-labelledby="shop-title">
      <header className="page__head">
        <p className="section-label" dir="ltr">SECTION 01 — SHOP / DROP 01</p>
        <h1 className="page__title" id="shop-title">
          {cat === 'men' ? 'فروشگاه مردانه' : cat === 'women' ? 'فروشگاه زنانه' : 'فروشگاه'}
        </h1>
        <p className="page__lead">دراپ ۰۱ — از پافر و بامبر تا تیشرت و شلوار؛ قطعات محدود. هر قطعه یک واحد ساختاریافته است.</p>
      </header>

      <div className="shop__toolbar">
        <nav className="tabs" aria-label="دسته‌بندی">
          {TABS.map((tab) => (
            <Link key={tab.key} to={tab.to} className={`tab${cat === tab.key ? ' is-active' : ''}`} aria-current={cat === tab.key ? 'page' : undefined}>
              {tab.label}
            </Link>
          ))}
        </nav>
        <p className="micro micro--fa shop__count">
          {q ? `نتیجه جستجو برای «${q}» — ` : ''}
          {toFa(list.length)} قطعه
        </p>
      </div>

      {list.length === 0 ? (
        <div className="page__empty">
          <p>قطعه‌ای با این مشخصات پیدا نشد.</p>
          <Link to="/shop" className="btn">نمایش همه قطعات</Link>
        </div>
      ) : (
        <div className="product-grid">
          {list.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
