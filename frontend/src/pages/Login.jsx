import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { api } from '../api';
import { useAuth } from '../contexts';
import { ErrorNote } from '../components/ui.jsx';
import { Layout } from '../components/Layout';
import { formatPhone, validators } from '../utils';

export function LoginPage({ setToast }) {
  const { token, setToken, setUser } = useAuth();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ username: '', email: '', phone: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const nav = useNavigate();

  const validate = () => {
    if (!validators.required(form.username)) return 'Имя пользователя обязательно';
    if (form.username.trim().length < 3) return 'Минимум 3 символа в имени';
    if (!validators.required(form.password)) return 'Пароль обязателен';
    if (form.password.length < 6) return 'Пароль от 6 символов';
    if (mode === 'register') {
      if (!validators.email(form.email)) return 'Введите корректный email';
      if (!validators.phone(form.phone)) return 'Формат телефона: +7 (XXX) XXX-XX-XX';
    }
    return '';
  };

  const submit = async () => {
    const validationError = validate();
    if (validationError) { setError(validationError); setToast({ title: 'Проверьте форму', message: validationError }); return; }
    setError('');
    setLoading(true);
    try {
      const payload = mode === 'login' ? { username: form.username.trim(), password: form.password } : {
        username: form.username.trim(),
        password: form.password,
        email: form.email.trim(),
        phone: form.phone,
      };
      const res = await api(`/api/auth/${mode}`, { method: 'POST', body: payload });
      setToken(res.token);
      setUser(res.user);
      localStorage.setItem('token', res.token);
      setToast({ title: 'Успешно', message: mode === 'login' ? 'Вы вошли' : 'Регистрация выполнена' });
      nav('/menu');
    } catch (err) {
      setToast({ title: 'Ошибка авторизации', message: err.message });
    } finally {
      setLoading(false);
    }
  };

  if (token) return <Navigate to="/menu" />;

  return (
    <Layout>
      <div className="grid">
        <div className="card">
          <div className="flex">
            <button className={mode === 'login' ? '' : 'secondary'} onClick={() => setMode('login')}>Вход</button>
            <button className={mode === 'register' ? '' : 'secondary'} onClick={() => setMode('register')}>Регистрация</button>
          </div>
          <ErrorNote message={error} />
          {mode === 'register' && (
            <>
              <input aria-label="Email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              <input aria-label="Телефон" placeholder="Телефон" value={form.phone} onChange={(e) => setForm({ ...form, phone: formatPhone(e.target.value) })} />
            </>
          )}
          <input aria-label="Имя" placeholder="Имя пользователя" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} />
          <input aria-label="Пароль" placeholder="Пароль" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <button onClick={submit} disabled={loading}>{loading ? 'Загрузка...' : (mode === 'login' ? 'Войти' : 'Создать аккаунт')}</button>
        </div>
      </div>
    </Layout>
  );
}
