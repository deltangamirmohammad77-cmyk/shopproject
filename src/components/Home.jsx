import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchFeaturedProducts } from "../data/api";
import categories from "../data/categories";
import ProductCard from "./ProductCard";

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetchFeaturedProducts()
      .then((data) => {
        if (!active) return;
        setFeatured(data.slice(0, 4));
      })
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="home">
      <section className="hero">
        <div className="hero__text">
          <h1>
            تکنولوژی روز،
            <br />
            مستقیم تحویل شما
          </h1>
          <p>
            موبایل، لپ‌تاپ و لوازم دیجیتال اصل با گارانتی معتبر — جست‌وجو کن،
            مقایسه کن، سفارش بده.
          </p>
          <Link to="/products" className="btn btn--primary">
            مشاهده محصولات
          </Link>
        </div>
        <div className="hero__panel" aria-hidden="true">
          <div className="hero__panel-row" />
          <div className="hero__panel-row" />
          <div className="hero__panel-row" />
        </div>
      </section>

      <section className="categories">
        {categories
          .filter((c) => c.key !== "all")
          .map((c) => (
            <Link
              key={c.key}
              to={`/products?category=${c.key}`}
              className="category-chip"
            >
              {c.label}
            </Link>
          ))}
      </section>

      <section className="section">
        <div className="section__head">
          <h2>پرطرفدارترین محصولات</h2>
          <Link to="/products" className="link">
            همه محصولات ←
          </Link>
        </div>

        {loading ? (
          <p className="muted">در حال بارگذاری...</p>
        ) : (
          <div className="product-grid">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
