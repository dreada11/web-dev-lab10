const DISCOUNT_THRESHOLD = 3000;
const DISCOUNT_RATE = 0.1; // 10% скидка при заказе от 3 000 ₽
const VAT_RATE = 0.2; // НДС 20%

export function calculateCartTotals(items) {
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const hasDiscount = subtotal >= DISCOUNT_THRESHOLD;
  const discount = hasDiscount ? Math.round(subtotal * DISCOUNT_RATE) : 0;

  const afterDiscount = subtotal - discount;
  const vat = Math.round(afterDiscount * VAT_RATE);
  const total = afterDiscount + vat;

  return {
    totalCount,
    subtotal,
    discount,
    hasDiscount,
    discountThreshold: DISCOUNT_THRESHOLD,
    vat,
    total,
  };
}
