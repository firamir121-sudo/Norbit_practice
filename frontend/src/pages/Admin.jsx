import { useEffect, useMemo, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { api } from '../api';
import { useAuth } from '../contexts';
import { statusLabel } from '../utils';
import { Layout } from '../components/Layout';
import { EmptyState, ErrorNote, SectionHeader, Skeleton, StatusDot } from '../components/ui.jsx';

const roles = ['customer', 'manager', 'admin', 'chef'];

export function AdminPage({ setToast }) {
  const { token, user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [orders, setOrders] = useState([]);
  const [tables, setTables] = useState([]);
  const [menu, setMenu] = useState([]);
  const [users, setUsers] = useState([]);
  const [tableForm, setTableForm] = useState({ name: '', capacity: 2, location: '' });
  const [menuForm, setMenuForm] = useState({ name: '', price: '', category: '', description: '' });
  const [tableError, setTableError] = useState('');
  const [menuError, setMenuError] = useState('');
  const [loading, setLoading] = useState(false);

  const load = async () => {
    if (!token) return;
    setLoading(true);
    try {
      const [b, o, t, m, u] = await Promise.all([
        api('/api/bookings/tables', { token }),
        api('/api/orders', { token }),
        api('/api/tables'),
        api('/api/menu'),
        api('/api/users', { token }),
      ]);
      setBookings(b);
      setOrders(o);
      setTables(t);
      setMenu(m);
      setUsers(u);
    } catch (err) {
      setToast({ title: 'Ошибка загрузки админки', message: err.message });
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => { load(); }, [token]);

  const metrics = useMemo(() => {
    const revenue = orders.reduce((sum, o) => sum + Number(o.total || 0), 0);
    const pendingOrders = orders.filter((o) => o.status === 'pending').length;
    const activeBookings = bookings.filter((b) => b.status !== 'canceled').length;
    const canceledBookings = bookings.filter((b) => b.status === 'canceled').length;
    const roleSplit = roles.reduce((acc, r) => ({ ...acc, [r]: users.filter((u) => u.role === r).length }), {});
    return { revenue, pendingOrders, activeBookings, canceledBookings, roleSplit };
  }, [orders, bookings, users]);

  const createTable = async () => {
    if (!tableForm.name.trim()) { setTableError('Название стола обязательно'); return; }
    if (!tableForm.capacity || tableForm.capacity < 1) { setTableError('Вместимость должна быть > 0'); return; }
    setTableError('');
    try {
      await api('/api/tables', { method: 'POST', body: tableForm, token });
      setTableForm({ name: '', capacity: 2, location: '' });
      load();
    } catch (err) { setToast({ title: 'Не создали стол', message: err.message }); }
  };

  const createMenu = async () => {
    if (!menuForm.name.trim()) { setMenuError('Название блюда обязательно'); return; }
    if (!menuForm.price || Number(menuForm.price) <= 0) { setMenuError('Цена должна быть > 0'); return; }
    if (!menuForm.category.trim()) { setMenuError('Укажите категорию'); return; }
    setMenuError('');
    try {
      await api('/api/menu', { method: 'POST', body: menuForm, token });
      setMenuForm({ name: '', price: '', category: '', description: '' });
      load();
    } catch (err) { setToast({ title: 'Не сохранили блюдо', message: err.message }); }
  };

  const setTableStatus = async (id, status) => { await api(`/api/tables/${id}`, { method: 'PUT', body: { status }, token }); load(); };
  const toggleMenu = async (item) => { await api(`/api/menu/${item.id}`, { method: 'PUT', body: { available: !item.available }, token }); load(); };
  const removeTable = async (id) => { await api(`/api/tables/${id}`, { method: 'DELETE', token }); load(); };
  const removeMenu = async (id) => { await api(`/api/menu/${id}`, { method: 'DELETE', token }); load(); };
  const setBookingStatus = async (id, status) => { await api(`/api/bookings/tables/${id}/status`, { method: 'PATCH', body: { status }, token }); load(); };
  const setOrderStatus = async (id, status) => { await api(`/api/orders/${id}/status`, { method: 'PATCH', body: { status }, token }); load(); };
  const updateUserRole = async (id, role) => { await api(`/api/users/${id}/role`, { method: 'PATCH', body: { role }, token }); load(); };

  if (!token || !(user?.role === 'admin' || user?.role === 'manager' || user?.role === 'chef')) {
    return <Navigate to="/login" />;
  }

  return (
    <Layout>
      <SectionHeader title="Админ-панель" subtitle="Управляйте блюдами, столами, статусами и ролями">
        <button className="secondary" onClick={load}>Обновить</button>
      </SectionHeader>

      {loading && <Skeleton lines={4} />}

      <div className="grid" style={{ marginBottom: 16 }}>
        <div className="card">
          <h4>Выручка</h4>
          <p><strong>{metrics.revenue.toFixed(2)} ₽</strong></p>
          <p className="muted">Всего заказов: {orders.length}</p>
        </div>
        <div className="card">
          <h4>Заказы</h4>
          <p>Ожидают оплаты: {metrics.pendingOrders}</p>
          <p>В работе/доставке: {orders.filter((o) => ['paid', 'preparing', 'delivered'].includes(o.status)).length}</p>
        </div>
        <div className="card">
          <h4>Бронирования</h4>
          <p>Активные: {metrics.activeBookings}</p>
          <p>Отменены: {metrics.canceledBookings}</p>
        </div>
        <div className="card">
          <h4>Пользователи</h4>
          <p className="muted">Всего: {users.length}</p>
          <div className="flex" style={{ gap: 8, flexWrap: 'wrap' }}>
            {roles.map((r) => <span key={r} className="badge">{r}: {metrics.roleSplit[r]}</span>)}
          </div>
        </div>
      </div>

      <div className="grid">
        <div className="card">
          <h4>Столы</h4>
          <ErrorNote message={tableError} />
          <input aria-label="Название стола" placeholder="Название" value={tableForm.name} onChange={(e) => setTableForm({ ...tableForm, name: e.target.value })} />
          <input aria-label="Вместимость" type="number" placeholder="Вместимость" value={tableForm.capacity} onChange={(e) => setTableForm({ ...tableForm, capacity: Number(e.target.value) })} />
          <input aria-label="Локация" placeholder="Локация" value={tableForm.location} onChange={(e) => setTableForm({ ...tableForm, location: e.target.value })} />
          <button onClick={createTable}>Создать стол</button>
          <div className="grid">
            {tables.map((t) => (
              <div key={t.id} className="card">
                <strong>{t.name}</strong> · {t.capacity} мест
                <div>{t.location}</div>
                <div className="badge">{statusLabel(t.status)}</div>
                <button className="secondary" onClick={() => setTableStatus(t.id, t.status === 'active' ? 'inactive' : 'active')}>
                  {t.status === 'active' ? 'Скрыть' : 'Активировать'}
                </button>
                <button className="secondary" onClick={() => removeTable(t.id)}>Удалить</button>
              </div>
            ))}
            {tables.length === 0 && (
              <EmptyState title="Столов нет" description="Добавьте первый стол, чтобы открыть бронирования." />
            )}
          </div>
        </div>

        <div className="card">
          <h4>Меню</h4>
          <ErrorNote message={menuError} />
          <input aria-label="Название блюда" placeholder="Название" value={menuForm.name} onChange={(e) => setMenuForm({ ...menuForm, name: e.target.value })} />
          <input aria-label="Цена" type="number" placeholder="Цена" value={menuForm.price} onChange={(e) => setMenuForm({ ...menuForm, price: Number(e.target.value) })} />
          <input aria-label="Категория" placeholder="Категория" value={menuForm.category} onChange={(e) => setMenuForm({ ...menuForm, category: e.target.value })} />
          <textarea aria-label="Описание" placeholder="Описание" value={menuForm.description} onChange={(e) => setMenuForm({ ...menuForm, description: e.target.value })} />
          <button onClick={createMenu}>Сохранить блюдо</button>
          <div className="grid">
            {menu.map((m) => (
              <div key={m.id} className="card">
                <strong>{m.name}</strong> · {m.price} ₽
                <div>{m.category}</div>
                <div className="badge">{m.available ? 'в наличии' : 'скрыто'}</div>
                <button className="secondary" onClick={() => toggleMenu(m)}>{m.available ? 'Скрыть' : 'Показать'}</button>
                <button className="secondary" onClick={() => removeMenu(m.id)}>Удалить</button>
              </div>
            ))}
            {menu.length === 0 && (
              <EmptyState title="Меню пустое" description="Добавьте позиции, чтобы гости могли заказывать." />
            )}
          </div>
        </div>
      </div>

      <div className="card" style={{ marginTop: 16 }}>
        <h4>Бронирования</h4>
        {bookings.map((b) => (
          <div key={b.id} className="card">
            <div className="flex">
              <strong>Стол: {b.table ? b.table.name : '-'}</strong>
              <span className="badge"><StatusDot status={b.status} /> {statusLabel(b.status)}</span>
              <span className="badge">Гостей: {b.table_size}</span>
            </div>
            <div>{new Date(b.booking_time).toLocaleString()}</div>
            <div>Телефон: {b.phone}</div>
            <div>{b.comment}</div>
            {b.preorder?.length ? (
              <div>Предзаказ:
                <ul>
                  {b.preorder.map((p, idx) => {
                    const mi = menu.find((m) => m.id === p.menu_item_id);
                    return <li key={idx}>{mi ? mi.name : 'Позиция'} — {p.quantity}</li>;
                  })}
                </ul>
              </div>
            ) : <div>Предзаказ: нет</div>}
            <div className="flex">
              <button className="secondary" onClick={() => setBookingStatus(b.id, 'confirmed')}>Подтвердить</button>
              <button className="secondary" onClick={() => setBookingStatus(b.id, 'canceled')}>Отменить</button>
            </div>
          </div>
        ))}
        {bookings.length === 0 && <EmptyState title="Брони не найдены" description="Создайте бронь или обновите страницу." />}
      </div>

      <div className="card" style={{ marginTop: 16 }}>
        <h4>Заказы</h4>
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
                  <button key={st} className="secondary" onClick={() => setOrderStatus(o.id, st)}>{statusLabel(st)}</button>
                ))}
              </div>
            )}
          </div>
        ))}
        {orders.length === 0 && <EmptyState title="Заказов нет" description="Оформите доставку, чтобы увидеть список." />}
      </div>

      <div className="card" style={{ marginTop: 16 }}>
        <h4>Роли пользователей</h4>
        {users.map((u) => (
          <div key={u.id} className="flex" style={{ alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span>{u.username} ({u.email || 'без email'})</span>
            <select value={u.role} onChange={(e) => updateUserRole(u.id, e.target.value)}>
              {roles.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
        ))}
        {users.length === 0 && <EmptyState title="Пользователей нет" description="Регистрация пользователей пополнит список." />}
      </div>
    </Layout>
  );
}
