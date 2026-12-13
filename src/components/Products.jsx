import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { fetchProducts, searchProducts } from "../data/api";
import categories from "../data/categories";
import ProductCard from "./ProductCard";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading"); 
  const [searchParams, setSearchParams] = useSearchParams();

  const activeCategory = searchParams.get("category") || "all";
  const [query, setQuery] = useState("");

  function handleCategoryChange(key) {
    if (key === "all") {
      searchParams.delete("category");
    } else {
      searchParams.set("category", key);
    }
    setSearchParams(searchParams);
  }

  
  useEffect(() => {
    if (query.trim()) return; 
    setStatus("loading");
    fetchProducts({ category: activeCategory })
      .then((data) => {
        setProducts(data);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, [activeCategory, query]);

  
  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) return;
    setStatus("loading");
    const timer = setTimeout(() => {
      searchProducts(trimmed)
        .then((data) => {
          const filteredByCategory =
            activeCategory === "all"
              ? data
              : data.filter((p) => p.category === activeCategory);
          setProducts(filteredByCategory);
          setStatus("ready");
        })
        .catch(() => setStatus("error"));
    }, 400);
    return () => clearTimeout(timer);
  }, [query, activeCategory]);

  return (
    <div className="products-page">
      <aside className="filters">
        <h2 className="filters__title">دسته‌بندی</h2>
        <ul className="filters__list">
          {categories.map((c) => (
            <li key={c.key}>
              <button
                type="button"
                className={
                  "filters__item" +
                  (activeCategory === c.key ? " filters__item--active" : "")
                }
                onClick={() => handleCategoryChange(c.key)}
              >
                {c.label}
              </button>
            </li>
          ))}
        </ul>
      </aside>

      <section className="products-page__content">
        <div className="search-bar">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="جست‌وجوی محصول (مثلا iphone)..."
            className="search-bar__input"
          />
          <span className="search-bar__count">{products.length} محصول</span>
        </div>

        {status === "loading" && <p className="muted">در حال بارگذاری محصولات...</p>}
        {status === "error" && (
          <p className="error">مشکلی در دریافت محصولات پیش آمد.</p>
        )}

        {status === "ready" && products.length === 0 && (
          <p className="muted">محصولی با این مشخصات پیدا نشد.</p>
        )}

        {status === "ready" && products.length > 0 && (
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
