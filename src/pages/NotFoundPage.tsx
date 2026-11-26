import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="center-box">
      <h1>404</h1>
      <p>Trang bạn tìm kiếm không tồn tại.</p>
      <Link to="/" className="btn btn-primary">
        Quay về trang chủ
      </Link>
    </section>
  );
}
