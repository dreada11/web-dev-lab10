import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../../hooks/useCart';
import { formatPrice } from '../../utils/formatters';
import styles from './ProductCard.module.css';

export default function ProductCard({ product }) {
  const { items, addToCart } = useCart();
  const location = useLocation();

  const inCartItem = items.find((item) => item.productId === product.id);

  return (
    <article className={styles.card}>
      <Link
        to={`/product/${product.id}`}
        state={{ from: location.pathname + location.search }}
        className={styles.imageLink}
      >
        <img
          src={product.image}
          alt={product.title}
          className={styles.image}
          onError={(e) => {
             e.currentTarget.onerror = null;
             e.currentTarget.src = FALLBACK_IMAGE; 
          }}
        />
        <span className={styles.badge}>{product.category}</span>
      </Link>

      <div className={styles.body}>
        <div className={styles.meta}>
          <span className={product.inStock ? styles.inStock : styles.outOfStock}>
            {product.inStock ? 'В наличии' : 'Нет в наличии'}
          </span>
          <span className={styles.rating}>★ {product.rating}</span>
        </div>

        <h3 className={styles.title}>
          <Link
            to={`/product/${product.id}`}
            state={{ from: location.pathname + location.search }}
          >
            {product.title}
          </Link>
        </h3>

        <div className={styles.footer}>
          <span className={styles.price}>{formatPrice(product.price)}</span>
          <button
            type="button"
            className={styles.addBtn}
            disabled={!product.inStock}
            onClick={() => addToCart(product)}
          >
            {inCartItem ? `В корзине (${inCartItem.quantity})` : 'В корзину'}
          </button>
        </div>
      </div>
    </article>
  );
}
