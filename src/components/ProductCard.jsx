import { HeartIcon } from './Icons';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../lib/format';

export default function ProductCard({ product }) {
  const { openQuickView, addToCart, toggleWishlist, isWished } = useStore();
  const wished = isWished(product.id);

  return (
    <article className="card">
      <div className="card__media">
        <button type="button" className="card__open" onClick={() => openQuickView(product.id)} aria-label={`خرید سریع ${product.name}`}>
          <img src={product.images[0]} alt={product.name} loading="lazy" />
        </button>
        {product.badge && <span className="tag card__badge">{product.badge}</span>}
        <button
          type="button"
          className="icon-btn card__wish"
          aria-label={wished ? `حذف ${product.name} از علاقه‌مندی‌ها` : `افزودن ${product.name} به علاقه‌مندی‌ها`}
          aria-pressed={wished}
          onClick={() => toggleWishlist(product.id)}
        >
          <HeartIcon filled={wished} />
        </button>
      </div>
      <div className="card__body">
        <p className="micro micro--fa card__line">{product.line}</p>
        <h3 className="card__name">{product.name}</h3>
        <p className="card__price">
          {formatPrice(product.price)}
          {product.oldPrice && <s>{formatPrice(product.oldPrice)}</s>}
        </p>
        <div className="card__actions">
          <button type="button" className="btn card__add" onClick={() => addToCart(product.id, product.sizes[0], 1)}>
            افزودن به سبد
          </button>
          <button type="button" className="card__quick" onClick={() => openQuickView(product.id)}>
            خرید سریع
          </button>
        </div>
      </div>
    </article>
  );
}
