const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://dummyjson.com';

const CATEGORY_LABELS = {
  beauty: 'Макияж и парфюм',
  'skin-care': 'Уход за кожей',
};

function mapDummyProduct(item, index, totalCount) {
  // У самого последнего товара специально задаём битую ссылку для демонстрации SVG-заглушки
  const isLastDemoBroken = index === totalCount - 1;

  return {
    id: String(item.id),
    title: item.title,
    category: CATEGORY_LABELS[item.category] || item.category,
    price: Math.round(Number(item.price) * 90),
    inStock: Number(item.stock) > 0,
    rating: Number(item.rating) || 4.5,
    image: isLastDemoBroken
      ? 'https://invalid-link.example'
      : item.thumbnail || item.images?.[0] || '',
    description: item.description,
  };
}

export async function fetchProducts({ search = '', signal } = {}) {
  const [beautyRes, skinCareRes] = await Promise.all([
    fetch(`${BASE_URL}/products/category/beauty`, { signal }),
    fetch(`${BASE_URL}/products/category/skin-care`, { signal }),
  ]);

  if (!beautyRes.ok || !skinCareRes.ok) {
    throw new Error('Не удалось загрузить каталог косметики с сервера DummyJSON');
  }

  const [beautyData, skinCareData] = await Promise.all([
    beautyRes.json(),
    skinCareRes.json(),
  ]);

  const combined = [
    ...(beautyData.products || []),
    ...(skinCareData.products || []),
  ];

  const mapped = combined.map((item, idx) =>
    mapDummyProduct(item, idx, combined.length)
  );

  const normalized = search.trim().toLowerCase();
  if (!normalized) {
    return mapped;
  }

  return mapped.filter(
    (item) =>
      item.title.toLowerCase().includes(normalized) ||
      item.category.toLowerCase().includes(normalized)
  );
}

export async function fetchProductById(id, { signal } = {}) {
  const response = await fetch(`${BASE_URL}/products/${encodeURIComponent(id)}`, {
    signal,
  });

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('Товар с таким ID не найден');
    }
    throw new Error('Ошибка при загрузке карточки товара');
  }

  const data = await response.json();
  return mapDummyProduct(data, 0, 2);
}

export function getCategories() {
  return ['Все', 'Макияж и парфюм', 'Уход за кожей'];
}
