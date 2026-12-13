import { useState } from "react";

const faqs = [
  {
    q: "چگونه سفارش خود را پیگیری کنم؟",
    a: "از صفحه «سفارش‌ها» می‌توانید وضعیت هر سفارش را مشاهده کنید.",
  },
  {
    q: "زمان ارسال محصولات چقدر است؟",
    a: "سفارش‌های تهران ۱ تا ۲ روز کاری و سایر شهرها ۲ تا ۴ روز کاری زمان می‌برد.",
  },
  {
    q: "آیا امکان مرجوعی کالا وجود دارد؟",
    a: "تا ۷ روز پس از تحویل، در صورت سالم بودن کالا امکان مرجوعی وجود دارد.",
  },
];

export default function Support() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <div className="support-page">
      <section className="static-page">
        <h1>پشتیبانی</h1>
        <p>پاسخ سوالات پرتکرار را اینجا پیدا کنید یا با ما در تماس باشید.</p>

        <div className="faq-list">
          {faqs.map((item) => (
            <details key={item.q} className="faq-item">
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="contact-card">
        <h2>ارسال پیام به پشتیبانی</h2>
        {sent && <p className="success">پیام شما ارسال شد، به‌زودی پاسخ می‌دهیم.</p>}
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            نام
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            ایمیل
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            پیام
            <textarea
              name="message"
              rows="4"
              value={form.message}
              onChange={handleChange}
              required
            />
          </label>
          <button type="submit" className="btn btn--primary">
            ارسال پیام
          </button>
        </form>
      </section>
    </div>
  );
}
