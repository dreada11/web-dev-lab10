export function formatPrice(value) {
  const num = Number(value) || 0;
  return `${num.toLocaleString('ru-RU')} ₽`;
}

const FALLBACK_SVG = `<svg xmlns="http://w3.org" width="400" height="360" viewBox="0 0 400 360">
  <rect width="400" height="360" fill="#fde8ef"/>
  <rect x="150" y="115" width="100" height="145" rx="22" fill="#ffeae4" stroke="#e87a64" stroke-width="5"/>
  <rect x="172" y="84" width="56" height="32" rx="8" fill="#e88ca5"/>
  <text x="200" y="305" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#7c6868">Нет фото · Peach &amp; Bloom</text>
</svg>`;

export const FALLBACK_IMAGE = `data:image/svg+xml;utf8,${encodeURIComponent(FALLBACK_SVG)}`;
