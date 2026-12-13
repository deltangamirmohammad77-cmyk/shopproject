// این فایل درخواست‌های Ajax واقعی را به سرویس عمومی DummyJSON می‌زند
// (https://dummyjson.com) که یک REST API واقعی با محصولات و عکس‌های واقعی است.
// برای اتصال به بک‌اند خودتان کافیست BASE_URL را عوض کنید.

const BASE_URL = "https://dummyjson.com";

// نرخ نمایشی برای تبدیل قیمت دلاری API به تومان (فقط جنبه نمایشی دارد)
const USD_TO_TOMAN = 850000;

function normalizeProduct(p) {
  return {
    id: p.id,
    name: p.title,
    brand: p.brand || p.category,
    category: p.category,
    price: Math.round(p.price * USD_TO_TOMAN),
    rating: p.rating,
    image: p.thumbnail,
    images: p.images || [p.thumbnail],
    description: p.description,
    stock: p.stock,
  };
}

export async function fetchProducts({ category = "all", limit = 24 } = {}) {
  const url =
    category && category !== "all"
      ? `${BASE_URL}/products/category/${category}?limit=${limit}`
      : `${BASE_URL}/products?limit=${limit}`;

  const res = await fetch(url);
  if (!res.ok) throw new Error("خطا در دریافت لیست محصولات");
  const data = await res.json();
  return data.products.map(normalizeProduct);
}

export async function searchProducts(query) {
  const res = await fetch(`${BASE_URL}/products/search?q=${encodeURIComponent(query)}`);
  if (!res.ok) throw new Error("خطا در جست‌وجوی محصولات");
  const data = await res.json();
  return data.products.map(normalizeProduct);
}

export async function fetchProductById(id) {
  const res = await fetch(`${BASE_URL}/products/${id}`);
  if (!res.ok) throw new Error("محصول مورد نظر یافت نشد");
  const data = await res.json();
  return normalizeProduct(data);
}


export async function fetchFeaturedProducts() {
  const relatedCategories = ["smartphones", "laptops", "tablets", "mobile-accessories"];
  const results = await Promise.all(
    relatedCategories.map((cat) =>
      fetch(`${BASE_URL}/products/category/${cat}?limit=4`).then((r) => r.json())
    )
  );
  const merged = results.flatMap((r) => r.products).map(normalizeProduct);
  return merged.sort((a, b) => b.rating - a.rating).slice(0, 8);
}


const mockOrders = [
  { id: "ORD-1042", date: "1404/06/12", items: ["Samsung Galaxy S10", "AirPods Max Silver"], total: 25880000, status: "تحویل شده" },
  { id: "ORD-1039", date: "1404/06/03", items: ["Apple MacBook Pro 14"], total: 3200000, status: "در حال ارسال" },
  { id: "ORD-1031", date: "1404/05/21", items: ["iPad Air", "Mechanical Keyboard"], total: 46600000, status: "تحویل شده" },
  { id: "ORD-1024", date: "1404/05/09", items: ["iPhone 13 Pro"], total: 5600000, status: "لغو شده" },
];

export async function fetchOrders() {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return mockOrders;
}
