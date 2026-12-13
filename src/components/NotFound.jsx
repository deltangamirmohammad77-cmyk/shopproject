import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="empty-state">
      <h1>۴۰۴</h1>
      <p>صفحه مورد نظر پیدا نشد.</p>
      <Link to="/" className="link">
        بازگشت به خانه ←
      </Link>
    </div>
  );
}
