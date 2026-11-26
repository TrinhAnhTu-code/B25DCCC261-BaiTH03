import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { fetchProducts } from '../features/products/productsSlice';
import { addToCart } from '../features/cart/cartSlice';

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const { items, status, error } = useAppSelector((state) => state.products);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts());
    }
  }, [dispatch, status]);

  const productId = Number(id);
  const product = items.find((item) => item.id === productId);

  if (status === 'loading') {
    return <p className="status-msg">Đang tải thông tin sản phẩm...</p>;
  }

  if (status === 'failed') {
    return <p className="error-text">Lỗi tải dữ liệu: {error}</p>;
  }

  if (!product) {
    return (
      <div className="center-box">
        <h2>Không tìm thấy sản phẩm</h2>
        <Link to="/" className="btn btn-primary">
          Quay về trang chủ
        </Link>
      </div>
    );
  }

  return (
    <section>
      <Link to="/" className="back-link">
        ← Quay lại danh sách
      </Link>

      <div className="detail-layout">
        <div className="detail-image-box">
          <img src={product.image} alt={product.title} className="detail-image" />
        </div>

        <div className="detail-info">
          <span className="product-category">{product.category}</span>
          <h1>{product.title}</h1>
          <p className="detail-price">${product.price.toFixed(2)}</p>
          <p className="detail-description">{product.description}</p>

          <button
            type="button"
            onClick={() => dispatch(addToCart(product))}
            className="btn btn-primary btn-lg"
          >
            Thêm vào giỏ hàng
          </button>
        </div>
      </div>
    </section>
  );
}
