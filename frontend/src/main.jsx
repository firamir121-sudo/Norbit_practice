import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './styles.css';
import { AuthContext, CartContext } from './contexts';
import { api } from './api';
import { Toast } from './components/Toast';
import { HomePage } from './pages/Home';
import { LoginPage } from './pages/Login';
import { MenuPage } from './pages/Menu';
import { OrdersPage } from './pages/Orders';
import { BookingsPage } from './pages/Bookings';
import { CheckoutPage } from './pages/Checkout';
import { AdminPage } from './pages/Admin';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [toast, setToast] = useState(null);
  const [authLoading, setAuthLoading] = useState(false);

  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try { setCart(JSON.parse(savedCart)); } catch (_) { setCart([]); }
    }
  }, []);

  useEffect(() => {
    const loadMe = async () => {
      if (!token) return;
       setAuthLoading(true);
      try {
        const res = await api('/api/auth/me', { token });
        setUser(res.user);
      } catch (err) {
        setToken('');
        localStorage.removeItem('token');
        setUser(null);
      }
      setAuthLoading(false);
    };
    loadMe();
  }, [token]);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const ProtectedRoute = ({ children, roles }) => {
    if (!token && !authLoading) return <Navigate to="/login" />;
    if (roles && roles.length) {
      if (authLoading) return null;
      if (!user) return <Navigate to="/login" />;
      if (!roles.includes(user.role)) return <Navigate to="/" />;
    }
    return children;
  };

  const authValue = { token, setToken, user, setUser };
  const cartValue = {
    cart,
    addItem: (item) => {
      const found = cart.find((c) => c.id === item.id);
      if (found) setCart(cart.map((c) => c.id === item.id ? { ...c, qty: c.qty + 1 } : c));
      else setCart([...cart, { ...item, qty: 1 }]);
    },
    removeItem: (id) => setCart(cart.filter((c) => c.id !== id)),
    clearCart: () => setCart([]),
  };

  return (
    <AuthContext.Provider value={authValue}>
      <CartContext.Provider value={cartValue}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage setToast={setToast} />} />
            <Route path="/menu" element={<MenuPage setToast={setToast} />} />
            <Route
              path="/orders"
              element={(
                <ProtectedRoute>
                  <OrdersPage setToast={setToast} />
                </ProtectedRoute>
              )}
            />
            <Route
              path="/bookings"
              element={(
                <ProtectedRoute>
                  <BookingsPage setToast={setToast} />
                </ProtectedRoute>
              )}
            />
            <Route
              path="/checkout"
              element={(
                <ProtectedRoute>
                  <CheckoutPage setToast={setToast} />
                </ProtectedRoute>
              )}
            />
            <Route
              path="/admin"
              element={(
                <ProtectedRoute roles={['admin', 'manager', 'chef']}>
                  <AdminPage setToast={setToast} />
                </ProtectedRoute>
              )}
            />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
          <Toast toast={toast} onClose={() => setToast(null)} />
        </BrowserRouter>
      </CartContext.Provider>
    </AuthContext.Provider>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
