import { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation, Link } from 'react-router-dom';
import { fetchProductById } from '../api/client';
import { useCart } from '../hooks/useCart';
import { formatPrice } from '../utils/formatters';
import { Loader, ErrorState } from '../components/StatusView/StatusView';
import styles from './ProductPage.module.css';

export default function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { items, addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState('loading');
  const [errorMessage, setErrorMessage] = useState('');

   useEffect(() => {
    const controller = new AbortController();

    async function loadProduct() {
      setStatus('loading');

      try {
        const data = await fetchProductById(id, { signal: controller.signal });
        setProduct(data);
        setStatus('success');
      } catch (err) {
        if (err.name === 'AbortError') return;
        setErrorMessage(err.message || 'Товар не найден');
        setStatus('error');
      }
    }

    loadProduct();

    return () => {
      controller.abort();
    };
  }, [id]);

  const handleBack = () => {
    if (location.state?.from) {
      navigate(location.state.from);
    } else {
      navigate('/');
    }
  };

  if (status === 'loading') {
    return <Loader message="Загружаем информацию о товаре..." />;
  }

  if (status === 'error' || !product) {
    return (
      <div>
        <button type="button" className={styles.backBtn} onClick={handleBack}>
          ← Назад в каталог
        </button>
        <ErrorState message={errorMessage} />
      </div>
    );
  }

  const inCartItem = items.find((item) => item.productId === product.id);

  return (
    <section>
      <button type="button" className={styles.backBtn} onClick={handleBack}>
        ← Назад в каталог
      </button>

      <article className={styles.card}>
        <img
          src={product.image}
          alt={product.title}
          className={styles.image}
          onError={(e) => {
            e.currentTarget.src = '/placeholder.svg';
          }}
        />

        <div className={styles.info}>
          <span className={styles.category}>{product.category}</span>
          <h1 className={styles.title}>{product.title}</h1>

          <div className={styles.meta}>
            <span className={product.inStock ? styles.inStock : styles.outOfStock}>
              {product.inStock ? 'В наличии' : 'Нет в наличии'}
            </span>
            <span className={styles.rating}>Рейтинг: ★ {product.rating}</span>
          </div>

          <p className={styles.description}>{product.description}</p>

          <div className={styles.priceRow}>
            <span className={styles.price}>{formatPrice(product.price)}</span>
            <button
              type="button"
              className={styles.addBtn}
              disabled={!product.inStock}
              onClick={() => addToCart(product)}
            >
              {inCartItem ? `Добавить ещё (в корзине: ${inCartItem.quantity})` : 'Добавить в корзину'}
            </button>
            {inCartItem && (
              <Link to="/cart" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
                Перейти в корзину →
              </Link>
            )}
          </div>
        </div>
      </article>
    </section>
  );
}
