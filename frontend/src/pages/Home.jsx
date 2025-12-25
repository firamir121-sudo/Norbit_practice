import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';

export function HomePage() {
  const features = [
    { title: 'Быстрое меню', desc: 'Посмотрите блюда, добавьте в корзину и оформите заказ без лишних шагов.' },
    { title: 'Столы онлайн', desc: 'Выберите время и размер компании, забронируйте стол заранее.' },
    { title: 'Уведомления', desc: 'Следите за статусом заказа и брони в личном кабинете.' },
  ];

  const stats = [
    { label: 'Меню', value: '20+ блюд' },
    { label: 'Столы', value: '8 вариантов' },
    { label: 'Доставка', value: 'в течение часа' },
  ];

  return (
    <Layout>
      <div className="hero card hero-with-image">
        <div className="hero-copy">
          <p className="eyebrow">Гастропаб онлайн</p>
          <h2 className="hero-title">Закажите блюда или забронируйте стол за пару минут</h2>
          <p className="hero-sub">Актуальное меню, онлайн-оплата, статусы заказов и бронирований в одном личном кабинете.</p>
          <div className="flex" style={{ gap: 12, marginTop: 8 }}>
            <Link className="pill active" to="/menu">Смотреть меню</Link>
            <Link className="pill ghost" to="/bookings">Бронировать стол</Link>
          </div>
          <div className="stat-strip">
            {stats.map((s) => (
              <div key={s.label} className="stat">
                <div className="eyebrow">{s.label}</div>
                <strong>{s.value}</strong>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-image" aria-hidden="true">Kitchen flow</div>
      </div>

      <div className="grid feature-grid" style={{ marginTop: 18 }}>
        {features.map((f) => (
          <div key={f.title} className="card feature-card">
            <h3 style={{ margin: '8px 0 6px' }}>{f.title}</h3>
            <p className="muted" style={{ margin: 0 }}>{f.desc}</p>
          </div>
        ))}
      </div>
    </Layout>
  );
}
