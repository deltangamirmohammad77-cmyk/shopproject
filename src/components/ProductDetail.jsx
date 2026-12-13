import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchProductById } from "../data/api";

function formatPrice(value) {
  return value.toLocaleString("fa-IR") + " تومان";
}

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    setStatus("loading");
    fetchProductById(id)
      .then((data) => {
        setProduct(data);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, [id]);

  if (status === "loading") return <p className="muted">در حال بارگذاری...</p>;
  if (status === "error" || !product)
    return (
      <div className="empty-state">
        <p>این محصول پیدا نشد.</p>
        <Link to="/products" className="link">
          بازگشت به محصولات ←
        </Link>
      </div>
    );

  return (
    <div className="product-detail">
      <div className="product-detail__image">
        <img src={product.image} alt={product.name} loading="lazy" />
      </div>
      <div className="product-detail__info">
        <span className="product-card__brand">{product.brand}</span>
        <h1>{product.name}</h1>
        <p className="product-detail__desc">{product.description}</p>
        <div className="product-detail__meta">
          <span className="product-card__rating">★ {product.rating}</span>
          <span className="product-card__price product-detail__price">
            {formatPrice(product.price)}
          </span>
        </div>
        <button type="button" className="btn btn--primary">
          افزودن به سبد خرید
        </button>
        <Link to="/products" className="link product-detail__back">
          ← بازگشت به محصولات
        </Link>
      </div>
    </div>
  );
}
