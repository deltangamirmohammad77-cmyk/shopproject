# کالابازار — فروشگاه اینترنتی موبایل و دیجیتال (React)

پروژه فروشگاهی با React، React Router و شبیه‌سازی Ajax (fetch).

## امکانات
- صفحات: خانه، محصولات، جزئیات محصول، سفارش‌ها، پشتیبانی، درباره ما (با `react-router-dom`)
- فیلتر بر اساس دسته‌بندی و جست‌وجوی زنده در صفحه محصولات — همه با **Ajax واقعی**
- تمام محصولات و عکس‌ها از یک API واقعی و رایگان به‌نام [DummyJSON](https://dummyjson.com) با `fetch` خوانده می‌شوند (نه فایل محلی)، پس عکس‌ها همیشه واقعی و آنلاین هستند
- رندر لیست‌ها با `.map()`
- طراحی کامل بدون نیاز به فریم‌ورک CSS خارجی (فایل `src/index.css`)
- راست‌به‌چپ (RTL) و فونت فارسی Vazirmatn

> نکته: چون DummyJSON یک فروشگاه فارسی نیست، دسته‌بندی‌ها را روی چهار دسته‌ی واقعی و مرتبطش (`smartphones`, `laptops`, `tablets`, `mobile-accessories`) تنظیم کرده‌ایم و قیمت دلاری را با یک ضریب نمایشی به تومان تبدیل می‌کنیم (در `src/data/api.js`).

## نصب و اجرا

```bash
npm install
npm run dev
```

سپس آدرس نمایش داده‌شده در ترمینال (معمولاً `http://localhost:5173`) را در مرورگر باز کنید.

## ساختار پروژه

```
src/
  main.jsx            # تعریف مسیرها (Routes)
  App.jsx             # چیدمان اصلی (Navbar + Outlet + Footer)
  index.css           # تمام استایل پروژه
  data/
    api.js            # توابع fetch (شبیه‌سازی Ajax)
    categories.js
  components/
    Navbar.jsx
    Footer.jsx
    Home.jsx
    Products.jsx
    ProductCard.jsx
    ProductDetail.jsx
    Orders.jsx
    About.jsx
    Support.jsx
    NotFound.jsx
```

## نکات برای ادامه توسعه
- برای اتصال به بک‌اند و API خودتان، کافیست مقدار `BASE_URL` در `src/data/api.js` را با آدرس سرور خودتان جایگزین کنید؛ ساختار توابع همینطور می‌ماند.
- برای افزودن سبد خرید واقعی، یک Context یا state سراسری (مثل Zustand) اضافه کنید و دکمه «افزودن به سبد خرید» در `ProductDetail.jsx` را به آن وصل کنید.
- سفارش‌ها (`fetchOrders`) چون API عمومی واقعی ندارند، داخل خود `src/data/api.js` به‌صورت داده نمونه با یک تاخیر کوچک شبیه‌سازی شده‌اند.
