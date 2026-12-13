import { Link } from "react-router-dom";

function formatPrice(value) {
  return value.toLocaleString("fa-IR") + " تومان";
}

export default function ProductCard({ product }) {
  return (
    <Link to={`/products/${product.id}`} className="product-card">
      <div className="product-card__image">
        <img src={product.image} alt={product.name} loading="lazy" />
      </div>
      <div className="product-card__body">
        <span className="product-card__brand">{product.brand}</span>
        <h3 className="product-card__name">{product.name}</h3>
        <div className="product-card__footer">
          <span className="product-card__price">
            {formatPrice(product.price)}
          </span>
          <span className="product-card__rating">★ {product.rating}</span>
        </div>
      </div>
    </Link>
  );
}
