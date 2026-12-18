export function formatPrice(value) {
  const num = Number(value) || 0;
  return `${num.toLocaleString('ru-RU')} ₽`;
}
