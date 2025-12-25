import { useEffect, useMemo, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { api } from '../api';
import { useAuth } from '../contexts';
import { Layout } from '../components/Layout';
import { EmptyState, ErrorNote, SectionHeader, Skeleton, StatusDot } from '../components/ui.jsx';
import { formatPhone, statusLabel, validators } from '../utils';

export function BookingsPage({ setToast }) {
  const { token, user } = useAuth();
  const [list, setList] = useState([]);
  const [tables, setTables] = useState([]);
  const [available, setAvailable] = useState([]);
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filterStatus, setFilterStatus] = useState('');
  const [filterPhone, setFilterPhone] = useState('');
  const [error, setError] = useState('');
  const [submitLoading, setSubmitLoading] = useState(false);

  const [form, setForm] = useState({ table_size: 2, booking_time: '', phone: '', comment: '', table_id: '', preorder: [] });
  const [minTime] = useState(() => new Date(Date.now() + 30 * 60 * 1000).toISOString().slice(0, 16));

  const loadBookings = async () => {
    if (!token) return;
    setLoading(true);
    try {
      const res = await api('/api/bookings/tables', { token });
      setList(res);
    } catch (err) {
      setToast({ title: 'Ошибка бронирований', message: err.message });
    } finally {
      setLoading(false);
    }
  };
  const loadTables = async () => {
    try {
      const res = await api('/api/tables');
      setTables(res);
    } catch (err) {
      setToast({ title: 'Ошибка столов', message: err.message });
    }
  };
  const loadMenu = async () => {
    try {
      const res = await api('/api/menu');
      setMenu(res);
    } catch (err) {
      setToast({ title: 'Ошибка меню', message: err.message });
    }
  };

  useEffect(() => { loadTables(); loadMenu(); if (token) loadBookings(); }, [token]);

  const checkAvailability = async () => {
    setAvailable([]);
    if (!form.booking_time) return;
    try {
      const res = await api(`/api/tables/availability?when=${encodeURIComponent(form.booking_time)}&partySize=${form.table_size}`);
      setAvailable(res);
    } catch (err) {
      setToast({ title: 'Ошибка доступности', message: err.message });
    }
  };
  useEffect(() => { if (form.booking_time) checkAvailability(); }, [form.booking_time, form.table_size]);

  const addPreorder = (menuId) => {
    const existing = form.preorder.find((p) => p.menu_item_id === menuId);
    if (existing) {
      setForm({ ...form, preorder: form.preorder.map((p) => p.menu_item_id === menuId ? { ...p, quantity: p.quantity + 1 } : p) });
    } else {
      setForm({ ...form, preorder: [...form.preorder, { menu_item_id: menuId, quantity: 1 }] });
    }
  };

  const validate = () => {
    if (!form.booking_time) return 'Выберите дату и время';
    if (form.table_size < 1) return 'Размер компании должен быть >= 1';
    if (!validators.phone(form.phone)) return 'Формат телефона: +7 (XXX) XXX-XX-XX';
    return '';
  };

  const submit = async () => {
    if (!token) { setToast({ title: 'Требуется вход', message: 'Авторизуйтесь, чтобы бронировать' }); return; }
    const validationError = validate();
    if (validationError) { setError(validationError); setToast({ title: 'Проверьте данные', message: validationError }); return; }
    setError('');
    setSubmitLoading(true);
    try {
      await api('/api/bookings/tables', { method: 'POST', body: form, token });
      setToast({ title: 'Бронь создана', message: 'Мы уведомим об изменениях статуса' });
      setForm({ ...form, comment: '', preorder: [] });
      loadBookings();
    } catch (err) {
      setToast({ title: 'Ошибка бронирования', message: err.message });
    } finally {
      setSubmitLoading(false);
    }
  };

  const cancel = async (id) => {
    try {
      await api(`/api/bookings/tables/${id}/cancel`, { method: 'PATCH', token });
      loadBookings();
    } catch (err) {
      setToast({ title: 'Ошибка отмены', message: err.message });
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await api(`/api/bookings/tables/${id}/status`, { method: 'PATCH', body: { status }, token });
      loadBookings();
    } catch (err) {
      setToast({ title: 'Ошибка статуса', message: err.message });
    }
  };

  const filtered = useMemo(() => {
    return list.filter((b) => {
      const byStatus = filterStatus ? b.status === filterStatus : true;
      const byPhone = filterPhone ? (b.phone || '').includes(filterPhone) : true;
      return byStatus && byPhone;
    });
  }, [list, filterStatus, filterPhone]);

  if (!token) return <Navigate to="/login" />;

  return (
    <Layout>
      <SectionHeader title="Бронирования">
        <select aria-label="Статус" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
          <option value="">Все статусы</option>
          <option value="pending">{statusLabel('pending')}</option>
          <option value="confirmed">{statusLabel('confirmed')}</option>
          <option value="canceled">{statusLabel('canceled')}</option>
        </select>
        <input aria-label="Поиск по телефону" style={{ maxWidth: 200 }} placeholder="Поиск по телефону" value={filterPhone} onChange={(e) => setFilterPhone(e.target.value)} />
        <button className="secondary" onClick={loadBookings}>Обновить</button>
      </SectionHeader>
      {loading && <Skeleton lines={3} />}
      <div className="grid">
        <div className="card">
          <h4>Создать бронь</h4>
          <ErrorNote message={error} />
          <input type="datetime-local" min={minTime} value={form.booking_time} onChange={(e) => setForm({ ...form, booking_time: e.target.value })} />
          <input type="number" min={1} max={20} value={form.table_size} onChange={(e) => setForm({ ...form, table_size: Number(e.target.value) })} placeholder="Гостей" aria-label="Гостей" />
          <input placeholder="Телефон" value={form.phone} onChange={(e) => setForm({ ...form, phone: formatPhone(e.target.value) })} />
          <textarea placeholder="Комментарий" value={form.comment} onChange={(e) => setForm({ ...form, comment: e.target.value })} />
          <select value={form.table_id} onChange={(e) => setForm({ ...form, table_id: e.target.value })}>
            <option value="">Без выбора стола</option>
            {tables.map((t) => <option key={t.id} value={t.id}>{t.name} · {t.capacity} мест</option>)}
          </select>
          <div className="muted">Предзаказ:</div>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(120px,1fr))' }}>
            {menu.map((m) => (
              <button key={m.id} className="secondary" onClick={() => addPreorder(m.id)}>{m.name}</button>
            ))}
          </div>
          {form.preorder.length === 0 ? <p className="muted">Нет предзаказа</p> : (
            <ul>
              {form.preorder.map((p, idx) => {
                const mi = menu.find((m) => m.id === p.menu_item_id);
                return <li key={idx}>{mi ? mi.name : 'Позиция'} — {p.quantity}</li>;
              })}
            </ul>
          )}
          <button onClick={submit} disabled={submitLoading}>{submitLoading ? 'Бронируем...' : 'Забронировать'}</button>
          <div className="muted">Доступные столы под выбранное время:</div>
          <div className="grid">
            {available.map((t) => <div key={t.id} className="card">{t.name} · {t.capacity} мест</div>)}
            {!available.length && <p className="muted">Нет данных — выберите время</p>}
          </div>
        </div>

        <div className="card">
          <h4>Мои бронирования</h4>
          {filtered.map((b) => (
            <div key={b.id} className="card">
              <div className="flex">
                <strong>Стол: {b.table ? b.table.name : '—'}</strong>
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
                      return <li key={idx}>{mi ? mi.name : '—'} — {p.quantity}</li>;
                    })}
                  </ul>
                </div>
              ) : <div>Предзаказ: нет</div>}
              <div className="flex">
                <button className="secondary" onClick={() => cancel(b.id)}>Отменить</button>
                {(user?.role === 'admin' || user?.role === 'manager') && (
                  <>
                    <button className="secondary" onClick={() => updateStatus(b.id, 'confirmed')}>Подтвердить</button>
                    <button className="secondary" onClick={() => updateStatus(b.id, 'canceled')}>Отменить (админ)</button>
                  </>
                )}
              </div>
            </div>
          ))}
          {filtered.length === 0 && !loading && <EmptyState title="Нет броней" description="Создайте первую бронь через форму выше" />}
        </div>
      </div>
    </Layout>
  );
}
