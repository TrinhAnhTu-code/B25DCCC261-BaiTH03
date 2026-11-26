import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { useAppSelector } from '../app/hooks';
import { selectCartTotalQuantity } from '../features/cart/cartSlice';

export function Header() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const totalQuantity = useAppSelector(selectCartTotalQuantity);

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo">
          ShopMini
        </Link>

        <nav className="nav">
          <Link to="/" className="nav-link">
            Trang chủ
          </Link>

          <Link to="/cart" className="nav-link cart-link">
            Giỏ hàng <span className="badge">{totalQuantity}</span>
          </Link>

          {user ? (
            <div className="user-section">
              <span className="username">Xin chào, {user.username}</span>
              <button type="button" onClick={logout} className="btn btn-outline">
                Đăng xuất
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn btn-primary">
              Đăng nhập
            </Link>
          )}

          <button
            type="button"
            onClick={toggleTheme}
            className="btn btn-outline"
            aria-label="Đổi giao diện sáng tối"
          >
            {theme === 'light' ? '🌙 Tối' : '☀️ Sáng'}
          </button>
        </nav>
      </div>
    </header>
  );
}
