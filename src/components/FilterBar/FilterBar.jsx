import styles from './FilterBar.module.css';

export default function FilterBar({
  search,
  onSearchChange,
  categories,
  selectedCategory,
  onCategoryChange,
  minPrice,
  maxPrice,
  onMinPriceChange,
  onMaxPriceChange,
  priceError,
  onlyInStock,
  onOnlyInStockChange,
  onReset,
}) {
  return (
    <aside className={styles.sidebar} aria-label="Поиск и фильтры каталога">
      <h2 className={styles.heading}>Фильтры</h2>

      <div className={styles.field}>
        <label htmlFor="search-input" className={styles.label}>
          Поиск по названию
        </label>
        <input
          id="search-input"
          type="search"
          className={styles.input}
          placeholder="Например: крем, румяна..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="category-select" className={styles.label}>
          Категория
        </label>
        <select
          id="category-select"
          className={styles.select}
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.field}>
        <span className={styles.label}>Цена, ₽</span>
        <div className={styles.priceRow}>
          <input
            type="number"
            min="0"
            placeholder="От"
            aria-label="Минимальная цена"
            aria-invalid={Boolean(priceError)}
            className={styles.input}
            value={minPrice}
            onChange={(e) => onMinPriceChange(e.target.value)}
          />
          <input
            type="number"
            min="0"
            placeholder="До"
            aria-label="Максимальная цена"
            aria-invalid={Boolean(priceError)}
            className={styles.input}
            value={maxPrice}
            onChange={(e) => onMaxPriceChange(e.target.value)}
          />
        </div>
        {priceError && (
          <p className={styles.errorText} role="alert">
            {priceError}
          </p>
        )}
      </div>

      <label className={styles.checkboxLabel}>
        <input
          type="checkbox"
          className={styles.checkbox}
          checked={onlyInStock}
          onChange={(e) => onOnlyInStockChange(e.target.checked)}
        />
        <span>Только в наличии</span>
      </label>

      <button type="button" className={styles.resetBtn} onClick={onReset}>
        Сбросить фильтры
      </button>
    </aside>
  );
}
