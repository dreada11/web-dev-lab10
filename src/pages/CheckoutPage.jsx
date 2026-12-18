import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { calculateCartTotals } from '../utils/calculations';
import { formatPrice } from '../utils/formatters';
import { validateOrderForm, COMMENT_SOFT_LIMIT } from '../utils/validators';
import styles from './CheckoutPage.module.css';

const INITIAL_VALUES = {
  fullName: '',
  email: '',
  phone: '',
  deliveryType: 'courier',
  address: '',
  comment: '',
};

export default function CheckoutPage() {
  const { items, clearCart } = useCart();
  const [values, setValues] = useState(INITIAL_VALUES);
  const [touched, setTouched] = useState({});
  const [submittedOrder, setSubmittedOrder] = useState(null);

  const totals = useMemo(() => calculateCartTotals(items), [items]);
  const errors = useMemo(() => validateOrderForm(values), [values]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({
      fullName: true,
      email: true,
      phone: true,
      address: true,
    });

    if (Object.keys(errors).length > 0) {
      return;
    }

    setSubmittedOrder({
      customer: values.fullName.trim(),
      total: totals.total,
      count: totals.totalCount,
    });
    clearCart();
  };

  if (submittedOrder) {
    return (
      <section className={styles.successCard}>
        <h1>Спасибо за заказ, {submittedOrder.customer}!</h1>
        <p>
          Ваш заказ ({submittedOrder.count} шт.) на сумму{' '}
          <strong>{formatPrice(submittedOrder.total)}</strong> успешно оформлен.
        </p>
        <Link
          to="/"
          style={{
            display: 'inline-block',
            marginTop: '18px',
            padding: '10px 20px',
            background: 'var(--color-primary)',
            color: '#fff',
            borderRadius: 'var(--radius-sm)',
          }}
        >
          Вернуться в каталог
        </Link>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className={styles.successCard}>
        <h1>Нет товаров для оформления</h1>
        <p>Сначала добавьте понравившуюся косметику в корзину.</p>
        <Link
          to="/"
          style={{
            display: 'inline-block',
            marginTop: '18px',
            padding: '10px 20px',
            background: 'var(--color-primary)',
            color: '#fff',
            borderRadius: 'var(--radius-sm)',
          }}
        >
          Перейти в каталог
        </Link>
      </section>
    );
  }

  const isCommentOverLimit = values.comment.length > COMMENT_SOFT_LIMIT;

  return (
    <section>
      <h1 className={styles.title}>Оформление заказа</h1>

      <div className={styles.layout}>
        <div className={styles.formCard}>
          <form className={styles.form} noValidate onSubmit={handleSubmit}>
            <div className={styles.field}>
              <label htmlFor="fullName" className={styles.label}>
                ФИО получателя *
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                value={values.fullName}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(touched.fullName && errors.fullName)}
                aria-describedby={touched.fullName && errors.fullName ? 'fullName-error' : undefined}
                className={`${styles.input} ${
                  touched.fullName && errors.fullName ? styles.inputInvalid : ''
                }`}
                placeholder="Иванова Анна Сергеевна"
              />
              {touched.fullName && errors.fullName && (
                <p id="fullName-error" className={styles.errorMsg} role="alert">
                  {errors.fullName}
                </p>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="email" className={styles.label}>
                Электронная почта *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(touched.email && errors.email)}
                aria-describedby={touched.email && errors.email ? 'email-error' : undefined}
                className={`${styles.input} ${
                  touched.email && errors.email ? styles.inputInvalid : ''
                }`}
                placeholder="anna@example.ru"
              />
              {touched.email && errors.email && (
                <p id="email-error" className={styles.errorMsg} role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="phone" className={styles.label}>
                Телефон *
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={values.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(touched.phone && errors.phone)}
                aria-describedby={touched.phone && errors.phone ? 'phone-error' : undefined}
                className={`${styles.input} ${
                  touched.phone && errors.phone ? styles.inputInvalid : ''
                }`}
                placeholder="+7 (999) 123-45-67"
              />
              {touched.phone && errors.phone && (
                <p id="phone-error" className={styles.errorMsg} role="alert">
                  {errors.phone}
                </p>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="deliveryType" className={styles.label}>
                Способ получения
              </label>
              <select
                id="deliveryType"
                name="deliveryType"
                value={values.deliveryType}
                onChange={handleChange}
                className={styles.select}
              >
                <option value="courier">Курьерская доставка</option>
                <option value="pickup">Самовывоз из бутика Peach &amp; Bloom</option>
              </select>
            </div>

            {values.deliveryType === 'courier' && (
              <div className={styles.field}>
                <label htmlFor="address" className={styles.label}>
                  Адрес доставки *
                </label>
                <input
                  id="address"
                  name="address"
                  type="text"
                  value={values.address}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(touched.address && errors.address)}
                  aria-describedby={touched.address && errors.address ? 'address-error' : undefined}
                  className={`${styles.input} ${
                    touched.address && errors.address ? styles.inputInvalid : ''
                  }`}
                  placeholder="г. Омск, ул. Ленина, д. 10, кв. 25"
                />
                {touched.address && errors.address && (
                  <p id="address-error" className={styles.errorMsg} role="alert">
                    {errors.address}
                  </p>
                )}
              </div>
            )}

            <div className={styles.field}>
              <label htmlFor="comment" className={styles.label}>
                Комментарий к заказу (пожелания по упаковке или доставке)
              </label>
              <textarea
                id="comment"
                name="comment"
                rows="3"
                value={values.comment}
                onChange={handleChange}
                aria-describedby="comment-counter"
                className={styles.textarea}
                placeholder="Например: положить подарочную открытку..."
              />
              <div id="comment-counter" className={styles.counterRow}>
                <span>
                  {isCommentOverLimit
                    ? 'Рекомендуемая длина превышена — мы постараемся учесть весь текст.'
                    : 'Мягкий лимит символов'}
                </span>
                <span className={isCommentOverLimit ? styles.counterWarn : ''}>
                  {values.comment.length} / {COMMENT_SOFT_LIMIT}
                </span>
              </div>
            </div>

            <button type="submit" className={styles.submitBtn}>
              Подтвердить заказ на {formatPrice(totals.total)}
            </button>
          </form>
        </div>

        <aside className={styles.summaryCard} aria-label="Состав заказа">
          <h2 style={{ margin: '0 0 14px', fontSize: '1.2rem' }}>Ваш заказ</h2>
          {items.map((item) => (
            <div key={item.productId} className={styles.summaryRow}>
              <span>
                {item.title} × {item.quantity}
              </span>
              <span>{formatPrice(item.price * item.quantity)}</span>
            </div>
          ))}
          <div className={styles.summaryRow}>
            <span>Скидка:</span>
            <span>{totals.hasDiscount ? `−${formatPrice(totals.discount)}` : '0 ₽'}</span>
          </div>
          <div className={styles.summaryRow}>
            <span>НДС (20%):</span>
            <span>{formatPrice(totals.vat)}</span>
          </div>
          <div className={styles.totalRow}>
            <span>К оплате:</span>
            <span>{formatPrice(totals.total)}</span>
          </div>
        </aside>
      </div>
    </section>
  );
}