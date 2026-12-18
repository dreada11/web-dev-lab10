import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section style={{ textAlign: 'center', padding: '48px 16px' }}>
      <h1>404 — Страница не найдена</h1>
      <p>Похоже, такой страницы в нашем магазине косметики нет.</p>
      <Link
        to="/"
        style={{
          display: 'inline-block',
          marginTop: '16px',
          padding: '10px 20px',
          backgroundColor: 'var(--color-primary)',
          color: '#fff',
          borderRadius: 'var(--radius-sm)',
        }}
      >
        Вернуться в каталог
      </Link>
    </section>
  );
}
