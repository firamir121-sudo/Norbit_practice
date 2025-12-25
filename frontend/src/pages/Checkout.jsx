import { useMemo, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { api } from '../api';
import { useAuth, useCart } from '../contexts';
import { Layout } from '../components/Layout';
import { ErrorNote, SectionHeader } from '../components/ui.jsx';
import { formatPhone, validators } from '../utils';

export function CheckoutPage({ setToast }) {
  const { token } = useAuth();
  const nav = useNavigate();
  const { cart, removeItem, clearCart } = useCart();
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const total = useMemo(() => cart.reduce((s, i) => s + i.qty * i.price, 0), [cart]);

  const validate = () => {
    if (cart.length === 0) return 'Корзина пуста, нечего оформлять';
    if (!validators.required(address) || address.trim().length < 6) return 'Укажите адрес (минимум 6 символов)';
    if (!validators.phone(phone)) return 'Формат телефона: +7 (XXX) XXX-XX-XX';
    return '';
  };

  const submit = async () => {
    if (!token) { setToast({ title: 'Требуется вход', message: 'Войдите, чтобы оформить заказ' }); return; }
    const validationError = validate();
    if (validationError) { setError(validationError); setToast({ title: 'Проверьте данные', message: validationError }); return; }
    setError('');
    setLoading(true);
    try {
      const payload = {
        address: address.trim(),
        contact_number: phone,
        items: cart.map((c) => ({ menuItemId: c.id, quantity: c.qty })),
      };
      const order = await api('/api/orders', { method: 'POST', body: payload, token });
      clearCart();
      setToast({ title: 'Заказ создан', message: `#${order.id}, сумма ${order.total} ₽` });
      nav('/orders');
    } catch (err) {
      setToast({ title: 'Ошибка заказа', message: err.message });
    } finally {
      setLoading(false);
    }
  };

  if (!token) return <Navigate to="/login" />;

  return (
    <Layout>
      <SectionHeader title="Оформление заказа">
        <div className="muted">Итого: {total.toFixed(2)} ₽</div>
      </SectionHeader>
      <div className="grid">
        <div className="card">
          <h4>Корзина</h4>
          {cart.length === 0 ? <p className="muted">Пусто</p> : cart.map((c) => (
            <div key={c.id} className="flex">
              <span>{c.name}</span>
              <span className="badge">{c.price} ₽ x {c.qty}</span>
              <button className="secondary" onClick={() => removeItem(c.id)}>Убрать</button>
            </div>
          ))}
          <p><strong>Итого: {total.toFixed(2)} ₽</strong></p>
        </div>
        <div className="card">
          <h4>Контакты и адрес</h4>
          <ErrorNote message={error} />
          <input aria-label="Адрес доставки" placeholder="Адрес доставки" value={address} onChange={(e) => setAddress(e.target.value)} />
          <input aria-label="Телефон" placeholder="Телефон" value={phone} onChange={(e) => setPhone(formatPhone(e.target.value))} />
          <button onClick={submit} disabled={cart.length === 0 || loading}>{loading ? 'Оформляем...' : 'Оформить заказ'}</button>
        </div>
      </div>
    </Layout>
  );
}
