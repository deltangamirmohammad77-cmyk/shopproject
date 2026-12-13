import { useEffect, useState } from "react";
import { fetchOrders } from "../data/api";

function formatPrice(value) {
  return value.toLocaleString("fa-IR") + " تومان";
}

function statusClass(status) {
  if (status === "تحویل شده") return "badge badge--success";
  if (status === "در حال ارسال") return "badge badge--pending";
  return "badge badge--cancel";
}

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    fetchOrders()
      .then((data) => {
        setOrders(data);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, []);

  return (
    <div className="static-page">
      <h1>سفارش‌های من</h1>

      {status === "loading" && <p className="muted">در حال بارگذاری سفارش‌ها...</p>}
      {status === "error" && <p className="error">مشکلی در دریافت سفارش‌ها پیش آمد.</p>}

      {status === "ready" && (
        <div className="orders-table">
          <div className="orders-table__head">
            <span>شماره سفارش</span>
            <span>تاریخ</span>
            <span>اقلام</span>
            <span>مبلغ</span>
            <span>وضعیت</span>
          </div>
          {orders.map((order) => (
            <div key={order.id} className="orders-table__row">
              <span>{order.id}</span>
              <span>{order.date}</span>
              <span>{order.items.join("، ")}</span>
              <span>{formatPrice(order.total)}</span>
              <span className={statusClass(order.status)}>{order.status}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
