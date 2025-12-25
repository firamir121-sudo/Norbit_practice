import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import { useAuth } from '../contexts';
import { statusLabel } from '../utils';
import { Layout } from '../components/Layout';
import { EmptyState, ErrorNote, SectionHeader, Skeleton, StatusDot } from '../components/ui.jsx';

export function OrdersPage({ setToast }) {
  const { token, user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const load = async () => {
    if (!token) return;
    setLoading(true);
    setError('');
    try {
      const res = await api('/api/orders', { token });
      setOrders(res);
    } catch (err) {
      setError(err.message);
      setToast?.({ title: 'Ошибка заказов', message: err.message });
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => { load(); }, [token]);

  const updateStatus = async (id, status) => {
    try {
      await api(`/api/orders/${id}/status`, { method: 'PATCH', body: { status }, token });
      load();
    } catch (err) {
      setToast?.({ title: 'Не удалось обновить статус', message: err.message });
    }
  };

  if (!token) {
    return (
      <Layout>
        <EmptyState
          title="Войдите, чтобы видеть заказы"
          description="Авторизуйтесь, и мы подтянем историю заказов и статусы доставки."
          action={<Link className="pill" to="/login">Войти</Link>}
        />
      </Layout>
    );
  }

  return (
    <Layout>
      <SectionHeader title="Заказы" subtitle="Статусы кухни, оплата и состав заказов">
        <button className="secondary" onClick={load}>Обновить</button>
      </SectionHeader>
      <ErrorNote message={error} />
      {loading && <Skeleton lines={3} />}
      {orders.map((o) => (
        <div key={o.id} className="card order-card">
          <div className="flex">
            <strong>#{o.id}</strong>
            <span className="badge"><StatusDot status={o.status} /> {statusLabel(o.status)}</span>
            <span className="badge">Оплата: {statusLabel(o.payment_status)}</span>
            <span>Сумма: {o.total} ₽</span>
          </div>
          <div>Адрес: {o.address}</div>
          <div>Контакт: {o.contact_number}</div>
          <div>Состав:</div>
          <ul>
            {(o.items || []).map((i) => (
              <li key={i.id}>{i.menuItem ? i.menuItem.name : 'Позиция'} — {i.quantity} x {i.price} ₽</li>
            ))}
          </ul>
          {(user?.role === 'admin' || user?.role === 'manager') && (
            <div className="flex">
              {['pending', 'paid', 'preparing', 'delivered', 'canceled'].map((st) => (
                <button key={st} className="secondary" onClick={() => updateStatus(o.id, st)}>{statusLabel(st)}</button>
              ))}
            </div>
          )}
        </div>
      ))}
      {orders.length === 0 && !loading && (
        <EmptyState
          title="Заказов пока нет"
          description="Соберите корзину в меню и оформите доставку, чтобы увидеть заказы."
          action={<Link className="pill" to="/menu">К меню</Link>}
        />
      )}
    </Layout>
  );
}
