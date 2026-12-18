import styles from './StatusView.module.css';

export function Loader({ message = 'Загружаем косметику...' }) {
  return (
    <div className={styles.box} role="status" aria-live="polite">
      <div className={styles.spinner} />
      <p className={styles.text}>{message}</p>
    </div>
  );
}

export function ErrorState({ message = 'Не удалось загрузить данные', onRetry }) {
  return (
    <div className={styles.box} role="alert">
      <h2 className={styles.title}>Произошла ошибка</h2>
      <p className={styles.text}>{message}</p>
      {onRetry && (
        <button type="button" className={styles.retryBtn} onClick={onRetry}>
          Повторить запрос
        </button>
      )}
    </div>
  );
}

export function EmptyState({
  title = 'Ничего не найдено',
  description = 'Попробуйте изменить параметры поиска или сбросить фильтры.',
  action,
}) {
  return (
    <div className={styles.box}>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.text}>{description}</p>
      {action && <div style={{ marginTop: '16px' }}>{action}</div>}
    </div>
  );
}
