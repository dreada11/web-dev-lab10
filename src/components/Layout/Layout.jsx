import { NavLink, Link, Outlet } from 'react-router-dom';
import { useCart } from '../../hooks/useCart';
import styles from './Layout.module.css';

export default function Layout() {
  const { totalItems } = useCart();

  const getLinkClass = ({ isActive }) =>
    isActive ? `${styles.link} ${styles.activeLink}` : styles.link;

  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link to="/" className={styles.logo}>
            <span>Peach &amp; Bloom</span>
            <span className={styles.logoBadge}>Cosmetics</span>
          </Link>

          <nav className={styles.nav} aria-label="Основная навигация">
            <NavLink to="/" end className={getLinkClass}>
              Каталог
            </NavLink>
            <NavLink to="/cart" className={getLinkClass}>
              Корзина {totalItems > 0 ? `(${totalItems})` : ''}
            </NavLink>
            <NavLink to="/checkout" className={getLinkClass}>
              Оформление
            </NavLink>
          </nav>
        </div>
      </header>

      <main className={styles.main}>
        <Outlet />
      </main>

      <footer className={styles.footer}>
        <p>© 2026 Peach &amp; Bloom - Интернет-магазин уходовой и декоративной косметики</p>
      </footer>
    </div>
  );
}
