const { useState, useEffect, useMemo } = React;

async function api(path, { method = 'GET', body, token } = {}) {
    const res = await fetch(path, {
        method,
        headers: {
            'Content-Type': 'application/json',
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: body ? JSON.stringify(body) : undefined,
    });
    const text = await res.text();
    let data = {};
    try { data = text ? JSON.parse(text) : {}; } catch (e) { /* ignore */ }
    if (!res.ok) throw new Error(data.message || `Ошибка (${res.status})`);
    return data;
}

function Toast({ toast, onClose }) {
    if (!toast) return null;
    return (
        <div className="toast">
            <div style={{ fontWeight: 700, marginBottom: 4 }}>{toast.title}</div>
            <div>{toast.message}</div>
            <button className="secondary" style={{ marginTop: 8 }} onClick={onClose}>OK</button>
        </div>
    );
}

function Skeleton({ lines = 3 }) {
    return (
        <div>
            {Array.from({ length: lines }).map((_, idx) => <div key={idx} className="skeleton"></div>)}
        </div>
    );
}

function AuthPanel({ token, setToken, setUser, setToast }) {
    const [mode, setMode] = useState('login');
    const [form, setForm] = useState({ username: '', email: '', phone: '', password: '' });
    const [loading, setLoading] = useState(false);

    const submit = async () => {
        if (!form.username || !form.password || (mode === 'register' && !form.email)) {
            setToast({ title: 'Ошибка', message: 'Заполните обязательные поля' });
            return;
        }
        setLoading(true);
        try {
            const payload = mode === 'login' ? { username: form.username, password: form.password } : form;
            const res = await api(`/api/auth/${mode}`, { method: 'POST', body: payload });
            setToken(res.token);
            setUser(res.user);
            localStorage.setItem('token', res.token);
            setToast({ title: 'Успех', message: mode === 'login' ? 'Вход выполнен' : 'Регистрация выполнена' });
        } catch (err) {
            setToast({ title: 'Ошибка авторизации', message: err.message });
        } finally {
            setLoading(false);
        }
    };

    if (token) {
        return (
            <div className="card">
                <h3>Вы авторизованы</h3>
                <p>Токен сохранён. Доступ к заказам, броням и админке открыт.</p>
                <button className="secondary" onClick={() => { setToken(''); setUser(null); localStorage.removeItem('token'); }}>Выйти</button>
            </div>
        );
    }

    return (
        <div className="card">
            <div className="flex">
                <button className={mode === 'login' ? '' : 'secondary'} onClick={() => setMode('login')}>Вход</button>
                <button className={mode === 'register' ? '' : 'secondary'} onClick={() => setMode('register')}>Регистрация</button>
            </div>
            {mode === 'register' && (
                <>
                    <input placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                    <input placeholder="Телефон" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                </>
            )}
            <input placeholder="Логин" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} />
            <input placeholder="Пароль" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
            <button onClick={submit} disabled={loading}>{loading ? '...' : (mode === 'login' ? 'Войти' : 'Создать аккаунт')}</button>
        </div>
    );
}

function MenuSection({ token, cart, setCart, setToast }) {
    const [menu, setMenu] = useState([]);
    const [loading, setLoading] = useState(true);

    const load = async () => {
        setLoading(true);
        try {
            const items = await api('/api/menu');
            setMenu(items);
        } catch (err) {
            setToast({ title: 'Ошибка меню', message: err.message });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { load(); }, []);

    const addToCart = (item) => {
        const found = cart.find((c) => c.id === item.id);
        if (found) {
            setCart(cart.map((c) => c.id === item.id ? { ...c, qty: c.qty + 1 } : c));
        } else {
            setCart([...cart, { id: item.id, name: item.name, price: Number(item.price), qty: 1 }]);
        }
    };

    return (
        <section id="menu" className="card">
            <div className="section-title">
                <h3>Меню</h3>
                <button className="secondary" onClick={load}>Обновить</button>
            </div>
            {loading && <Skeleton lines={4} />}
            {!loading && (
                <div className="grid">
                    {menu.map((m) => (
                        <div key={m.id} className="card">
                            <h4>{m.name}</h4>
                            <div className="badge">{m.category || 'Общее'}</div>
                            <p>{m.description}</p>
                            <p><strong>{m.price} ₽</strong></p>
                            <button onClick={() => addToCart(m)}>В корзину</button>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}

function CartSection({ token, cart, setCart, setToast }) {
    const [address, setAddress] = useState('');
    const [contact, setContact] = useState('');

    const total = useMemo(() => cart.reduce((sum, i) => sum + i.qty * i.price, 0), [cart]);

    const checkout = async () => {
        if (!token) { setToast({ title: 'Нужен вход', message: 'Авторизуйтесь для оформления заказа' }); return; }
        if (!address || !contact || cart.length === 0) { setToast({ title: 'Данные', message: 'Добавьте позиции, адрес и телефон' }); return; }
        try {
            const payload = { address, contact_number: contact, items: cart.map((c) => ({ menuItemId: c.id, quantity: c.qty })) };
            const order = await api('/api/orders', { method: 'POST', body: payload, token });
            setToast({ title: 'Заказ создан', message: `№${order.id}, сумма ${order.total} ₽ (оплата симулирована)` });
            setCart([]);
        } catch (err) {
            setToast({ title: 'Ошибка заказа', message: err.message });
        }
    };

    return (
        <section id="cart" className="card">
            <h3>Корзина</h3>
            {cart.length === 0 ? <p>Пусто</p> : (
                <>
                    {cart.map((c) => (
                        <div key={c.id} className="flex">
                            <span>{c.name}</span>
                            <span className="badge">{c.price} ₽ x {c.qty}</span>
                            <button className="secondary" onClick={() => setCart(cart.filter((x) => x.id !== c.id))}>Удалить</button>
                        </div>
                    ))}
                    <p><strong>Итого: {total.toFixed(2)} ₽</strong></p>
                </>
            )}
            <input placeholder="Адрес доставки" value={address} onChange={(e) => setAddress(e.target.value)} />
            <input placeholder="Телефон" value={contact} onChange={(e) => setContact(e.target.value)} />
            <button disabled={cart.length === 0} onClick={checkout}>Оформить и оплатить (демо)</button>
        </section>
    );
}

function OrdersSection({ token, setToast }) {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(false);

    const load = async () => {
        if (!token) return;
        setLoading(true);
        try {
            const res = await api('/api/orders', { token });
            setOrders(res);
        } catch (err) {
            setToast({ title: 'Ошибка заказов', message: err.message });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { load(); }, [token]);

    if (!token) return <section id="orders" className="card"><p>Авторизуйтесь, чтобы увидеть заказы.</p></section>;

    return (
        <section id="orders" className="card">
            <div className="section-title">
                <h3>Мои заказы</h3>
                <button className="secondary" onClick={load}>Обновить</button>
            </div>
            {loading && <Skeleton lines={3} />}
            {orders.map((o) => (
                <div key={o.id} className="card">
                    <div className="flex">
                        <strong>#{o.id}</strong>
                        <span className="badge">{o.status}</span>
                        <span className="badge">Оплата: {o.payment_status}</span>
                        <span>Сумма: {o.total} ₽</span>
                    </div>
                    <div>Адрес: {o.address}</div>
                    <div>Телефон: {o.contact_number}</div>
                    <div>
                        Позиции:
                        <ul>
                            {(o.items || []).map((i) => {
                                const nm = i.menuItem ? i.menuItem.name : 'позиция';
                                return <li key={i.id}>{nm} — {i.quantity} x {i.price} ₽</li>;
                            })}
                        </ul>
                    </div>
                </div>
            ))}
            {orders.length === 0 && !loading && <p>Заказов пока нет</p>}
        </section>
    );
}

function TableBookings({ token, user, setToast }) {
    const [list, setList] = useState([]);
    const [tables, setTables] = useState([]);
    const [available, setAvailable] = useState([]);
    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState({ table_size: 2, booking_time: '', phone: '', comment: '', table_id: '' });
    const [minTime] = useState(() => new Date(Date.now() + 30 * 60 * 1000).toISOString().slice(0, 16)); // +30 минут

    const loadBookings = async () => {
        if (!token) return;
        setLoading(true);
        try {
            const res = await api('/api/bookings/tables', { token });
            setList(res);
        } catch (err) {
            setToast({ title: 'Ошибка броней', message: err.message });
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

    useEffect(() => { loadTables(); if (token) loadBookings(); }, [token]);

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

    const submit = async () => {
        if (!token) { setToast({ title: 'Нужен вход', message: 'Авторизуйтесь' }); return; }
        if (!form.booking_time || !form.phone) { setToast({ title: 'Данные', message: 'Время и телефон обязательны' }); return; }
        try {
            await api('/api/bookings/tables', { method: 'POST', body: { ...form, table_id: form.table_id || null }, token });
            setToast({ title: 'Бронь создана', message: 'Стол забронирован' });
            setForm({ ...form, comment: '' });
            loadBookings();
        } catch (err) {
            setToast({ title: 'Ошибка брони', message: err.message });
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

    const isStaff = user && (user.role === 'admin' || user.role === 'manager' || user.role === 'chef');

    return (
        <section id="bookings" className="card">
            <h3>Бронь столов</h3>
            <div className="grid">
                <div className="card">
                    <label>Количество гостей</label>
                    <input type="number" min="1" max="12" placeholder="Сколько гостей" value={form.table_size} onChange={(e) => setForm({ ...form, table_size: Number(e.target.value) })} />
                    <label>Дата и время (минимум через 30 минут)</label>
                    <input type="datetime-local" min={minTime} value={form.booking_time} onChange={(e) => setForm({ ...form, booking_time: e.target.value })} />
                    <label>Телефон для связи</label>
                    <input placeholder="Телефон" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                    <textarea placeholder="Комментарий" value={form.comment} onChange={(e) => setForm({ ...form, comment: e.target.value })} />
                    <select value={form.table_id} onChange={(e) => setForm({ ...form, table_id: e.target.value })}>
                        <option value="">Стол не выбран</option>
                        {available.map((t) => (
                            <option key={t.id} value={t.id}>
                                {t.name} — {t.capacity} мест {t.location ? `(${t.location})` : ''}
                            </option>
                        ))}
                    </select>
                    <button onClick={submit}>Забронировать</button>
                </div>
                <div>
                    <h4>Свободные столы</h4>
                    <div className="grid">
                        {available.map((t) => (
                            <div key={t.id} className="card">
                                <strong>{t.name}</strong>
                                <div>Мест: {t.capacity}</div>
                                <div>{t.location}</div>
                                <button className="secondary" onClick={() => setForm({ ...form, table_id: t.id })}>Выбрать</button>
                            </div>
                        ))}
                        {available.length === 0 && <p>Выберите дату/время и число гостей, чтобы увидеть свободные столы</p>}
                    </div>
                </div>
                <div>
                    <h4>Мои/все брони</h4>
                    {loading && <Skeleton lines={3} />}
                    {list.map((b) => (
                        <div key={b.id} className="card">
                            <div className="flex">
                                <strong>Стол: {b.table ? b.table.name : 'не выбран'}</strong>
                                <span className="badge">{b.status}</span>
                                <span className="badge">На {b.table_size}</span>
                            </div>
                            <div>{new Date(b.booking_time).toLocaleString()}</div>
                            <div>Телефон: {b.phone}</div>
                            <div>{b.comment}</div>
                            <button className="secondary" onClick={() => cancel(b.id)}>Отменить</button>
                        </div>
                    ))}
                    {list.length === 0 && !loading && <p>Пока нет броней</p>}
                </div>
                {isStaff && (
                    <div className="card">
                        <h4>Справочник столов</h4>
                        {tables.map((t) => (
                            <div key={t.id} className="card">
                                <strong>{t.name}</strong> — {t.capacity} мест
                                <div>{t.location}</div>
                                <div className="badge">{t.status}</div>
                            </div>
                        ))}
                        {tables.length === 0 && <p>Столы пока не заведены</p>}
                    </div>
                )}
            </div>
        </section>
    );
}

function AdminPanel({ token, user, setToast }) {
    const isAdmin = token && user && (user.role === 'admin' || user.role === 'manager' || user.role === 'chef');
    const [menuForm, setMenuForm] = useState({ name: '', price: '', category: '', description: '' });
    const [tableForm, setTableForm] = useState({ name: '', capacity: 2, location: '' });
    const [menuList, setMenuList] = useState([]);
    const [tableList, setTableList] = useState([]);

    const load = async () => {
        if (!isAdmin) return;
        try {
            const [menu, tables] = await Promise.all([
                api('/api/menu'),
                api('/api/tables'),
            ]);
            setMenuList(menu);
            setTableList(tables);
        } catch (err) {
            setToast({ title: 'Ошибка админки', message: err.message });
        }
    };

    useEffect(() => { load(); }, [token]);

    if (!isAdmin) return null;

    const createMenu = async () => {
        try {
            await api('/api/menu', { method: 'POST', body: menuForm, token });
            setMenuForm({ name: '', price: '', category: '', description: '' });
            setToast({ title: 'Готово', message: 'Блюдо создано' });
            load();
        } catch (err) { setToast({ title: 'Ошибка блюда', message: err.message }); }
    };
    const createTable = async () => {
        try {
            await api('/api/tables', { method: 'POST', body: tableForm, token });
            setTableForm({ name: '', capacity: 2, location: '' });
            setToast({ title: 'Готово', message: 'Стол добавлен' });
            load();
        } catch (err) { setToast({ title: 'Ошибка стола', message: err.message }); }
    };

    const removeMenu = async (id) => { await api(`/api/menu/${id}`, { method: 'DELETE', token }); load(); };
    const removeTable = async (id) => { await api(`/api/tables/${id}`, { method: 'DELETE', token }); load(); };

    const toggleMenuAvailable = async (item) => {
        await api(`/api/menu/${item.id}`, { method: 'PUT', body: { available: !item.available }, token });
        load();
    };
    const setTableStatus = async (table, status) => {
        await api(`/api/tables/${table.id}`, { method: 'PUT', body: { status }, token });
        load();
    };

    return (
        <section id="admin" className="card">
            <h3>Админка</h3>
            <div className="grid">
                <div className="card">
                    <h4>Блюдо</h4>
                    <input placeholder="Название" value={menuForm.name} onChange={(e) => setMenuForm({ ...menuForm, name: e.target.value })} />
                    <input type="number" placeholder="Цена" value={menuForm.price} onChange={(e) => setMenuForm({ ...menuForm, price: Number(e.target.value) })} />
                    <input placeholder="Категория" value={menuForm.category} onChange={(e) => setMenuForm({ ...menuForm, category: e.target.value })} />
                    <textarea placeholder="Описание" value={menuForm.description} onChange={(e) => setMenuForm({ ...menuForm, description: e.target.value })} />
                    <button onClick={createMenu}>Создать</button>
                    <div className="grid">
                        {menuList.map((m) => (
                            <div key={m.id} className="card">
                                <strong>{m.name}</strong> — {m.price} ₽
                                <div>{m.category}</div>
                                <div className="badge">{m.available ? 'в наличии' : 'нет'}</div>
                                <button className="secondary" onClick={() => toggleMenuAvailable(m)}>{m.available ? 'Выключить' : 'Включить'}</button>
                                <button className="secondary" onClick={() => removeMenu(m.id)}>Удалить</button>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="card">
                    <h4>Стол</h4>
                    <input placeholder="Название (например, A1)" value={tableForm.name} onChange={(e) => setTableForm({ ...tableForm, name: e.target.value })} />
                    <input type="number" placeholder="Вместимость" value={tableForm.capacity} onChange={(e) => setTableForm({ ...tableForm, capacity: Number(e.target.value) })} />
                    <input placeholder="Локация" value={tableForm.location} onChange={(e) => setTableForm({ ...tableForm, location: e.target.value })} />
                    <button onClick={createTable}>Создать</button>
                    <div className="grid">
                        {tableList.map((t) => (
                            <div key={t.id} className="card">
                                <strong>{t.name}</strong> — {t.capacity} мест
                                <div>{t.location}</div>
                                <div className="badge">{t.status}</div>
                                <button className="secondary" onClick={() => setTableStatus(t, t.status === 'active' ? 'inactive' : 'active')}>
                                    {t.status === 'active' ? 'Выключить' : 'Включить'}
                                </button>
                                <button className="secondary" onClick={() => removeTable(t.id)}>Удалить</button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

function App() {
    const [token, setToken] = useState(localStorage.getItem('token') || '');
    const [user, setUser] = useState(null);
    const [cart, setCart] = useState([]);
    const [toast, setToast] = useState(null);

    useEffect(() => {
        const loadMe = async () => {
            if (!token) return;
            try {
                const res = await api('/api/auth/me', { token });
                setUser(res.user);
            } catch (err) {
                setToken('');
                localStorage.removeItem('token');
            }
        };
        loadMe();
    }, [token]);

    return (
        <div className="container">
            <div className="section-title">
                <h2>Шляпа Кабана — онлайн-сервис</h2>
                {user ? <span className="badge">Пользователь: {user.username} ({user.role})</span> : <span className="badge">Гость</span>}
            </div>

            <div className="grid" id="auth">
                <AuthPanel token={token} setToken={setToken} setUser={setUser} setToast={setToast} />
                <CartSection token={token} cart={cart} setCart={setCart} setToast={setToast} />
            </div>

            <MenuSection token={token} cart={cart} setCart={setCart} setToast={setToast} />
            <OrdersSection token={token} setToast={setToast} />
            <TableBookings token={token} user={user} setToast={setToast} />
            <AdminPanel token={token} user={user} setToast={setToast} />

            <Toast toast={toast} onClose={() => setToast(null)} />
        </div>
    );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
