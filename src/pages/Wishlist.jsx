import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { useStore } from '../context/StoreContext';
import { Link } from '../lib/router';
import { toFa } from '../lib/format';

export default function Wishlist() {
  const { wishlist } = useStore();
  const list = products.filter((product) => wishlist.includes(product.id));

  return (
    <section className="page wishlist" aria-labelledby="wishlist-title">
      <header className="page__head">
        <p className="section-label" dir="ltr">SECTION — WISHLIST / SHOP707</p>
        <h1 className="page__title" id="wishlist-title">علاقه‌مندی‌ها</h1>
        <p className="page__lead">{toFa(list.length)} قطعه ذخیره شده است.</p>
      </header>

      {list.length === 0 ? (
        <div className="page__empty">
          <p>هنوز قطعه‌ای را به علاقه‌مندی‌ها اضافه نکرده‌اید.</p>
          <Link to="/shop" className="btn">رفتن به فروشگاه</Link>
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
