import { useEffect, useState } from 'react';
import type { ChangeEvent } from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { fetchProducts } from '../features/products/productsSlice';
import { ProductCard } from '../components/ProductCard';

export function HomePage() {
  const dispatch = useAppDispatch();
  const { items, status, error } = useAppSelector((state) => state.products);
  const [searchTerm, setSearchTerm] = useState<string>('');

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts());
    }
  }, [dispatch, status]);

  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const filteredProducts = items.filter((product) =>
    product.title.toLowerCase().includes(searchTerm.trim().toLowerCase())
  );

  return (
    <section>
      <div className="home-header">
        <h1>Sản phẩm nổi bật</h1>
        <input
          type="text"
          value={searchTerm}
          onChange={handleSearchChange}
          placeholder="Tìm kiếm sản phẩm theo tên..."
          className="search-input"
        />
      </div>

      {status === 'loading' && <p className="status-msg">Đang tải sản phẩm...</p>}

      {status === 'failed' && (
        <div className="error-box">
          <p>Lỗi: {error}</p>
          <button
            type="button"
            onClick={() => dispatch(fetchProducts())}
            className="btn btn-primary"
          >
            Thử lại
          </button>
        </div>
      )}

      {status === 'succeeded' && (
        <>
          {filteredProducts.length === 0 ? (
            <p className="status-msg">Không tìm thấy sản phẩm phù hợp.</p>
          ) : (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}
