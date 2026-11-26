import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import {
  clearCart,
  removeFromCart,
  selectCartItems,
  selectCartTotalPrice,
  selectCartTotalQuantity,
  updateQuantity,
} from '../features/cart/cartSlice';

export function CartPage() {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const totalQuantity = useAppSelector(selectCartTotalQuantity);
  const totalPrice = useAppSelector(selectCartTotalPrice);

  if (items.length === 0) {
    return (
      <div className="center-box">
        <h1>Giỏ hàng trống</h1>
        <p>Bạn chưa thêm sản phẩm nào vào giỏ hàng.</p>
        <Link to="/" className="btn btn-primary">
          Tiếp tục mua sắm
        </Link>
      </div>
    );
  }

  return (
    <section>
      <div className="page-header">
        <h1>Giỏ hàng ({totalQuantity} sản phẩm)</h1>
        <button
          type="button"
          onClick={() => dispatch(clearCart())}
          className="btn btn-danger"
        >
          Xoá toàn bộ giỏ
        </button>
      </div>

      <div className="cart-list">
        {items.map(({ product, quantity }) => (
          <div key={product.id} className="cart-item">
            <img
              src={product.image}
              alt={product.title}
              className="cart-item-image"
            />

            <div className="cart-item-info">
              <Link to={`/products/${product.id}`} className="cart-item-title">
                {product.title}
              </Link>
              <p className="cart-item-price">${product.price.toFixed(2)}</p>
            </div>

            <div className="quantity-controls">
              <button
                type="button"
                onClick={() =>
                  dispatch(
                    updateQuantity({ id: product.id, quantity: quantity - 1 })
                  )
                }
                className="btn btn-outline"
              >
                -
              </button>
              <span className="quantity-value">{quantity}</span>
              <button
                type="button"
                onClick={() =>
                  dispatch(
                    updateQuantity({ id: product.id, quantity: quantity + 1 })
                  )
                }
                className="btn btn-outline"
              >
                +
              </button>
            </div>

            <p className="cart-item-subtotal">
              ${(product.price * quantity).toFixed(2)}
            </p>

            <button
              type="button"
              onClick={() => dispatch(removeFromCart(product.id))}
              className="btn btn-danger"
            >
              Xoá
            </button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <h2>Tổng cộng: ${totalPrice.toFixed(2)}</h2>
        <Link to="/checkout" className="btn btn-primary btn-lg">
          Tiến hành thanh toán
        </Link>
      </div>
    </section>
  );
}
