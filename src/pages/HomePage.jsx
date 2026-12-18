import { useState, useEffect, useMemo, useCallback } from 'react';
import { fetchProducts, getCategories } from '../api/client';
import { useDebounce } from '../hooks/useDebounce';
import { validatePriceRange } from '../utils/validators';
import FilterBar from '../components/FilterBar/FilterBar';
import ProductCard from '../components/ProductCard/ProductCard';
import { Loader, ErrorState, EmptyState } from '../components/StatusView/StatusView';
import styles from './HomePage.module.css';

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errorMessage, setErrorMessage] = useState('');
  const [reloadTick, setReloadTick] = useState(0);

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Все');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [onlyInStock, setOnlyInStock] = useState(false);

  const debouncedSearch = useDebounce(search, 300);
  const categories = useMemo(() => getCategories(), []);
  const priceError = useMemo(
    () => validatePriceRange(minPrice, maxPrice),
    [minPrice, maxPrice]
  );

 useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      setStatus('loading');
      setErrorMessage('');

      try {
        const data = await fetchProducts({
          search: debouncedSearch,
          signal: controller.signal,
        });
        setProducts(data);
        setStatus('success');
      } catch (err) {
        if (err.name === 'AbortError') return;
        setErrorMessage(err.message || 'Ошибка при загрузке каталога');
        setStatus('error');
      }
    }

    loadProducts();

    return () => {
      controller.abort();
    };
  }, [debouncedSearch, reloadTick]);

  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      if (selectedCategory !== 'Все' && item.category !== selectedCategory) {
        return false;
      }
      if (onlyInStock && !item.inStock) {
        return false;
      }
      if (!priceError) {
        if (minPrice !== '' && item.price < Number(minPrice)) {
          return false;
        }
        if (maxPrice !== '' && item.price > Number(maxPrice)) {
          return false;
        }
      }
      return true;
    });
  }, [products, selectedCategory, onlyInStock, minPrice, maxPrice, priceError]);

  const handleResetFilters = useCallback(() => {
    setSearch('');
    setSelectedCategory('Все');
    setMinPrice('');
    setMaxPrice('');
    setOnlyInStock(false);
  }, []);

  return (
    <div>
      <section className={styles.hero}>
        <h1 className={styles.heroTitle}>Нежный уход и сияние каждый день</h1>
        <p className={styles.heroSubtitle}>
          Авторская коллекция уходовой и декоративной косметики Peach &amp; Bloom. Скидка 10% при заказе от 3 000 ₽.
        </p>
      </section>

      <div className={styles.catalogLayout}>
        <div className={styles.sidebarArea}>
          <FilterBar
            search={search}
            onSearchChange={setSearch}
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            minPrice={minPrice}
            maxPrice={maxPrice}
            onMinPriceChange={setMinPrice}
            onMaxPriceChange={setMaxPrice}
            priceError={priceError}
            onlyInStock={onlyInStock}
            onOnlyInStockChange={setOnlyInStock}
            onReset={handleResetFilters}
          />
        </div>

        <section className={styles.contentArea} aria-label="Список товаров">
          {status === 'loading' && <Loader />}

          {status === 'error' && (
            <ErrorState
              message={errorMessage}
              onRetry={() => setReloadTick((prev) => prev + 1)}
            />
          )}

          {status === 'success' && filteredProducts.length === 0 && (
            <EmptyState
              title="Средства не найдены"
              description="Попробуйте изменить поисковый запрос или ослабить фильтры."
              action={
                <button
                  type="button"
                  onClick={handleResetFilters}
                  style={{
                    padding: '9px 16px',
                    borderRadius: 'var(--radius-sm)',
                    border: 'none',
                    background: 'var(--color-primary)',
                    color: '#fff',
                    cursor: 'pointer',
                  }}
                >
                  Сбросить все фильтры
                </button>
              }
            />
          )}

          {status === 'success' && filteredProducts.length > 0 && (
            <>
              <div className={styles.toolbar}>
                <span>Найдено товаров: {filteredProducts.length}</span>
              </div>
              <div className={styles.grid}>
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
