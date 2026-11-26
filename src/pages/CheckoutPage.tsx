import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import {
  clearCart,
  selectCartItems,
  selectCartTotalPrice,
} from '../features/cart/cartSlice';

export function CheckoutPage() {
  const { user } = useAuth();
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const totalPrice = useAppSelector(selectCartTotalPrice);

  const [address, setAddress] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [orderSuccess, setOrderSuccess] = useState<boolean>(false);

  const handleOrder = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    dispatch(clearCart());
    setOrderSuccess(true);
  };

  if (orderSuccess) {
    return (
      <div className="success-box center-box">
        <h1>Đặt hàng thành công!</h1>
        <p>
          Cảm ơn <strong>{user?.username}</strong> đã mua sắm tại ShopMini. Đơn
          hàng của bạn đang được xử lý.
        </p>
        <Link to="/" className="btn btn-primary">
          Tiếp tục mua sắm
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="center-box">
        <h1>Không có sản phẩm để thanh toán</h1>
        <Link to="/" className="btn btn-primary">
          Quay về cửa hàng
        </Link>
      </div>
    );
  }

  return (
    <section className="checkout-layout">
      <div className="checkout-form-box">
        <h1>Thông tin thanh toán</h1>
        <p>
          Người đặt: <strong>{user?.username}</strong>
        </p>

        <form onSubmit={handleOrder} className="form">
          <div className="form-group">
            <label htmlFor="address">Địa chỉ giao hàng</label>
            <input
              id="address"
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Số nhà, đường, quận/huyện..."
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Số điện thoại</label>
            <input
              id="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="0901234567"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary btn-lg">
            Đặt hàng
          </button>
        </form>
      </div>

      <div className="checkout-summary">
        <h2>Đơn hàng của bạn</h2>
        <ul className="checkout-items">
          {items.map(({ product, quantity }) => (
            <li key={product.id} className="checkout-item">
              <span>
                {product.title} × {quantity}
              </span>
              <strong>${(product.price * quantity).toFixed(2)}</strong>
            </li>
          ))}
        </ul>
        <div className="checkout-total">
          <span>Tổng thanh toán</span>
          <strong>${totalPrice.toFixed(2)}</strong>
        </div>
      </div>
    </section>
  );
}
