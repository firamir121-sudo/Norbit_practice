import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import { useAuth, useCart } from '../contexts';
import { Layout } from '../components/Layout';
import { EmptyState, ErrorNote, SectionHeader, Skeleton } from '../components/ui.jsx';

const thumbColors = ['#f7c266', '#ff8c42', '#66c2ff', '#7cf29b', '#c3cbd5'];
const thumbFor = (name = '') => thumbColors[name.length % thumbColors.length];
const PAGE_SIZE = 6;

export function MenuPage({ setToast }) {
  const { token } = useAuth();
  const { addItem, cart } = useCart();
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [page, setPage] = useState(1);

  const categories = useMemo(() => {
    return Array.from(new Set(menu.map((m) => m.category).filter(Boolean)));
  }, [menu]);

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const items = await api('/api/menu');
      setMenu(items);
    } catch (err) {
      setError(err.message);
      setToast?.({ title: 'Ошибка меню', message: err.message });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);
  useEffect(() => { setPage(1); }, [search, category]);
  useEffect(() => {
    const id = setTimeout(() => setSearch(searchInput), 250);
    return () => clearTimeout(id);
  }, [searchInput]);

  const filtered = useMemo(() => {
    return menu.filter((m) => {
      const bySearch = search ? (m.name || '').toLowerCase().includes(search.toLowerCase()) : true;
      const byCat = category ? (m.category || '').toLowerCase() === category.toLowerCase() : true;
      return bySearch && byCat;
    });
  }, [menu, search, category]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  useEffect(() => {
    if (page > pageCount) setPage(pageCount);
  }, [page, pageCount]);

  const paged = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, page]);

  const total = useMemo(() => cart.reduce((s, i) => s + i.qty * i.price, 0), [cart]);

  return (
    <Layout>
      <SectionHeader title="Меню" subtitle="Фильтруйте и собирайте заказ без звонков">
        <input
          aria-label="Поиск по названиям"
          style={{ maxWidth: 220 }}
          placeholder="Поиск по названиям"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
        <select
          aria-label="Категория"
          style={{ maxWidth: 180 }}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">Все категории</option>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <span className="muted" aria-live="polite">Найдено: {filtered.length}</span>
        <button className="secondary" onClick={load}>Обновить</button>
      </SectionHeader>
      <ErrorNote message={error} />
      {loading && <Skeleton lines={4} />}
      {!loading && (
        paged.length ? (
          <>
            <div className="grid dish-grid">
              {paged.map((m) => (
                <div key={m.id} className="card dish-card">
                  <div className="dish-thumb" style={{ backgroundColor: thumbFor(m.name) }} aria-hidden="true">
                    <span>{(m.name || '?').slice(0, 1)}</span>
                  </div>
                  <div className="dish-info">
                    <div className="tag-row">
                      <div className="badge">{m.category || 'Без категории'}</div>
                      <strong>{m.price} ₽</strong>
                    </div>
                    <h4>{m.name}</h4>
                    <p className="muted">{m.description || 'Описание появится позже'}</p>
                    <button onClick={() => addItem({ id: m.id, name: m.name, price: Number(m.price) })}>
                      {token ? 'В корзину' : 'В корзину (после входа)'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex" style={{ marginTop: 12, justifyContent: 'space-between', alignItems: 'center' }}>
              <button className="secondary" disabled={page === 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>Назад</button>
              <span>Страница {page} / {pageCount}</span>
              <button className="secondary" disabled={page === pageCount} onClick={() => setPage((p) => Math.min(pageCount, p + 1))}>Вперед</button>
            </div>
          </>
        ) : (
          <EmptyState
            title="Нет блюд"
            description="Попробуйте сбросить фильтры или обновить список"
            action={<button className="secondary" onClick={() => { setCategory(''); setSearchInput(''); setSearch(''); load(); }}>Сбросить</button>}
          />
        )
      )}
      <div className="card" style={{ marginTop: 16 }}>
        <h3>Корзина</h3>
        {cart.length === 0 ? <p className="muted">Пока пусто</p> : cart.map((c) => (
          <div key={c.id} className="flex">
            <span>{c.name}</span>
            <span className="badge">{c.price} ₽ x {c.qty}</span>
          </div>
        ))}
        <p><strong>Итого: {total.toFixed(2)} ₽</strong></p>
        <Link className="pill" to="/checkout">Перейти к оформлению</Link>
      </div>
    </Layout>
  );
}
