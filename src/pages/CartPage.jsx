import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../hooks/useCart';
import { calculateCartTotals } from '../utils/calculations';
import { formatPrice } from '../utils/formatters';
import styles from './CartPage.module.css';

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, clearCart } = useCart();

  const totals = useMemo(() => calculateCartTotals(items), [items]);

  if (items.length === 0) {
    return (
      <section className={styles.emptyBox}>
        <h1>Ваша корзина пуста</h1>
        <p>Добавьте любимые средства ухода или макияжа из нашего каталога.</p>
        <Link to="/" className={styles.checkoutBtn} style={{ maxWidth: '240px', margin: '18px auto 0' }}>
          Перейти в каталог
        </Link>
      </section>
    );
  }

  return (
    <section>
      <div className={styles.headerRow}>
        <h1 className={styles.title}>Корзина ({totals.totalCount})</h1>
        <button type="button" className={styles.clearBtn} onClick={clearCart}>
          Очистить корзину
        </button>
      </div>

      <div className={styles.container}>
        <div className={styles.list}>
          {items.map((item) => (
            <article key={item.productId} className={styles.itemCard}>
              <div className={styles.itemInfo}>
                <img
                  src={item.image}
                  alt={item.title}
                  className={styles.thumb}
                  onError={(e) => {
                    e.currentTarget.src = '/placeholder.svg';
                  }}
                />
                <div>
                  <h2 className={styles.itemTitle}>
                    <Link to={`/product/${item.productId}`}>{item.title}</Link>
                  </h2>
                  <p className={styles.itemPrice}>
                    {formatPrice(item.price)} × {item.quantity} шт. ={' '}
                    <strong>{formatPrice(item.price * item.quantity)}</strong>
                  </p>
                </div>
              </div>

              <div className={styles.controls}>
                <button
                  type="button"
                  className={styles.qtyBtn}
                  aria-label={`Уменьшить количество ${item.title}`}
                  onClick={() => updateQuantity(item.productId, -1)}
                >
                  −
                </button>
                <span className={styles.qtyValue}>{item.quantity}</span>
                <button
                  type="button"
                  className={styles.qtyBtn}
                  aria-label={`Увеличить количество ${item.title}`}
                  onClick={() => updateQuantity(item.productId, 1)}
                >
                  +
                </button>
                <button
                  type="button"
                  className={styles.removeBtn}
                  onClick={() => removeFromCart(item.productId)}
                >
                  Удалить
                </button>
              </div>
            </article>
          ))}
        </div>

        <aside className={styles.summary} aria-label="Итоги заказа">
          <h2 className={styles.summaryTitle}>Сумма заказа</h2>

          <div className={styles.summaryRow}>
            <span>Подытог ({totals.totalCount} шт.):</span>
            <span>{formatPrice(totals.subtotal)}</span>
          </div>

          <div className={`${styles.summaryRow} ${totals.hasDiscount ? styles.discountRow : ''}`}>
            <span>Скидка (10% от 3 000 ₽):</span>
            <span>{totals.hasDiscount ? `−${formatPrice(totals.discount)}` : '0 ₽'}</span>
          </div>

          {!totals.hasDiscount && (
            <p className={styles.hint}>
              Добавьте товаров ещё на{' '}
              <strong>{formatPrice(totals.discountThreshold - totals.subtotal)}</strong>, чтобы получить
              скидку 10%!
            </p>
          )}

          <div className={styles.summaryRow}>
            <span>НДС (20%):</span>
            <span>{formatPrice(totals.vat)}</span>
          </div>

          <div className={styles.totalRow}>
            <span>Итого:</span>
            <span>{formatPrice(totals.total)}</span>
          </div>

          <Link to="/checkout" className={styles.checkoutBtn}>
            Перейти к оформлению
          </Link>
        </aside>
      </div>
    </section>
  );
}
