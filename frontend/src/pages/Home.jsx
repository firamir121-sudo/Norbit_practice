import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';

export function HomePage() {
  const features = [
    { title: 'Доставка без звонков', desc: 'Оформление, оплата и отслеживание статусов внутри приложения, без лишних уточнений.', badge: 'до 45 минут' },
    { title: 'Живое бронирование столов', desc: 'Свободные столы и подтверждение онлайн. Предзаказ блюд — сразу в чеке.', badge: 'реальное время' },
    { title: 'Мастер-классы', desc: 'Записываем гостей на авторские классы и фиксируем количество мест.', badge: 'в пару кликов' },
    { title: 'Админка для команды', desc: 'Роли, статусы, меню, столы. Прозрачный контроль для менеджера и кухни.', badge: 'role-based' },
  ];

  const stats = [
    { label: 'Меню', value: '20+ позиций' },
    { label: 'Столы', value: '8 зон' },
    { label: 'Среднее время доставки', value: '42 мин' },
  ];

  return (
    <Layout>
      <div className="hero card hero-with-image">
        <div className="hero-copy">
          <p className="eyebrow">Новый сезон</p>
          <h2 className="hero-title">Гастробар без суеты: доставка, столы и мастер-классы</h2>
          <p className="hero-sub">Собрали всё в одном интерфейсе: меню, брони, онлайн-оплата и управляемая админка. Быстро, прозрачно, без звонков и хаоса.</p>
          <div className="flex" style={{ gap: 12, marginTop: 8 }}>
            <Link className="pill active" to="/menu">Смотреть меню</Link>
            <Link className="pill ghost" to="/bookings">Забронировать стол</Link>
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
            <div className="badge">{f.badge}</div>
            <h3 style={{ margin: '8px 0 6px' }}>{f.title}</h3>
            <p className="muted" style={{ margin: 0 }}>{f.desc}</p>
          </div>
        ))}
      </div>

      <div className="card" style={{ marginTop: 18 }}>
        <div className="section-title">
          <div className="stack">
            <div className="eyebrow">честный ux</div>
            <h2>Что получит гость</h2>
            <p className="subtitle">Показываем статусы, даём контроль над заказом и бронированием.</p>
          </div>
        </div>
        <ul>
          <li>Прозрачные статусы заказа и брони — видно, когда кухня приняла, готовит и доставляет.</li>
          <li>Быстрый предзаказ к столу: блюда сразу уходят в работу, кухня знает нагрузку заранее.</li>
          <li>Аккуратные формы без лишних полей: только адрес, телефон и комментарий.</li>
        </ul>
      </div>
    </Layout>
  );
}
