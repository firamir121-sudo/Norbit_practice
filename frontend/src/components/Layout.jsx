import { Link } from 'react-router-dom';
import { useActiveNav } from '../hooks/useActiveNav';
import { useAuth } from '../contexts';

export function Header() {
  const { user } = useAuth();
  const loc = useActiveNav();
  return (
    <header>
      <div className="brand">
        <h1 className="brand-mark">Гастробар</h1>
        <p className="brand-meta">доставка · бронирования · мастер-классы</p>
      </div>
      <nav>
        <Link className={`pill ${loc === '/' ? 'active' : ''}`} to="/">Главная</Link>
        <Link className={`pill ${loc === '/menu' ? 'active' : ''}`} to="/menu">Меню</Link>
        <Link className={`pill ${loc === '/orders' ? 'active' : ''}`} to="/orders">Заказы</Link>
        <Link className={`pill ${loc === '/bookings' ? 'active' : ''}`} to="/bookings">Бронирования</Link>
        {(user?.role === 'admin' || user?.role === 'manager' || user?.role === 'chef') && (
          <Link className={`pill ${loc === '/admin' ? 'active' : ''}`} to="/admin">Админка</Link>
        )}
      </nav>
      <div className="header-actions">
        {user ? <span className="pill ghost">Роль: {user.role}</span> : <Link className="pill ghost" to="/login">Войти</Link>}
      </div>
    </header>
  );
}

export function Layout({ children }) {
  return (
    <div className="page-shell">
      <Header />
      <main className="container">{children}</main>
      <footer>
        <div className="container footer-grid">
          <div className="footer-card">
            <h4>О гастробаре</h4>
            <p className="muted">Доставка, столы и мастер-классы в одном приложении. Собираем заказы, подтверждаем брони и ведём гостей без звонков.</p>
          </div>
          <div className="footer-card">
            <h4>Навигация</h4>
            <div className="pill-group">
              <Link className="pill ghost" to="/menu">Меню</Link>
              <Link className="pill ghost" to="/bookings">Столы</Link>
              <Link className="pill ghost" to="/orders">Заказы</Link>
              <Link className="pill ghost" to="/admin">Админка</Link>
            </div>
          </div>
          <div className="footer-card">
            <h4>Тех. детали</h4>
            <p className="muted">API: <code>/api/*</code></p>
            <p className="muted">Демо-вход: admin / admin123</p>
            <p className="muted">Swagger UI: /api/docs</p>
          </div>
        </div>
        <div className="footer-bottom">Работает на Express + React · скорость, понятный UX, без лишнего шума</div>
      </footer>
    </div>
  );
}
