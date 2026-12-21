"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type OrderRow = {
  id: number;
  number: string;
  customer_name: string;
  phone: string;
  governorate: string;
  city: string;
  address: string;
  total: number;
  status: string;
  created_at: string;
};

const STATUS_LABEL: Record<string, string> = {
  new: "جديد",
  confirmed: "مؤكد",
  shipped: "اتشحن",
  done: "اتسلّم",
  cancelled: "ملغي",
};

const NEXT: Record<string, string[]> = {
  new: ["confirmed", "cancelled"],
  confirmed: ["shipped", "cancelled"],
  shipped: ["done"],
  done: [],
  cancelled: [],
};

function egp(value: number) {
  return `${(value / 100).toLocaleString("en-US")} ج.م`;
}

function when(value: string) {
  return new Date(value).toLocaleDateString("ar-EG");
}

export default function OrderTable({ orders }: { orders: OrderRow[] }) {
  const router = useRouter();
  const [busy, setBusy] = useState<number | null>(null);

  async function setStatus(id: number, status: string) {
    setBusy(id);
    await fetch(`/api/admin/orders/${id}`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ status }),
    });
    setBusy(null);
    router.refresh();
  }

  async function remove(order: OrderRow) {
    const ok = window.confirm(
      `متأكد إنك عايز تحذف الطلب ${order.number}؟ الحذف نهائي ومش ممكن نرجّعه.`,
    );
    if (!ok) return;
    setBusy(order.id);
    const res = await fetch(`/api/admin/orders/${order.id}`, { method: "DELETE" });
    setBusy(null);
    if (!res.ok) {
      window.alert("الحذف ماحصلش. جرّب تاني.");
      return;
    }
    router.refresh();
  }

  if (orders.length === 0) {
    return <p className="orders-empty">مفيش طلبات لسه.</p>;
  }

  return (
    <>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>الطلب</th>
              <th>العميل</th>
              <th>العنوان</th>
              <th>الإجمالي</th>
              <th>التاريخ</th>
              <th>الحالة</th>
              <th>تحريك</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td className="latin">{order.number}</td>
                <td>
                  <div>{order.customer_name}</div>
                  <div style={{ fontSize: 12, color: "var(--ink-soft)" }}>{order.phone}</div>
                </td>
                <td style={{ fontSize: 12.5 }}>
                  {order.address} — {order.city}، {order.governorate}
                </td>
                <td>{egp(order.total)}</td>
                <td style={{ fontSize: 12, color: "var(--ink-soft)" }}>{when(order.created_at)}</td>
                <td>
                  <span className={`pill pill--${order.status}`}>{STATUS_LABEL[order.status] ?? order.status}</span>
                </td>
                <td>
                  <div className="row-actions">
                    {(NEXT[order.status] ?? []).map((next) => (
                      <button
                        key={next}
                        className="mini-btn"
                        disabled={busy === order.id}
                        onClick={() => setStatus(order.id, next)}
                      >
                        {STATUS_LABEL[next]}
                      </button>
                    ))}
                    <button
                      className="mini-btn mini-btn--danger"
                      disabled={busy === order.id}
                      onClick={() => remove(order)}
                    >
                      حذف
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="order-cards">
        {orders.map((order) => (
          <article className="order-card" key={order.id}>
            <header className="order-card__head">
              <span className="order-card__num latin">{order.number}</span>
              <span className={`pill pill--${order.status}`}>{STATUS_LABEL[order.status] ?? order.status}</span>
            </header>

            <dl className="order-card__fields">
              <div>
                <dt>العميل</dt>
                <dd>
                  {order.customer_name}
                  <a className="order-card__phone latin" href={`tel:${order.phone}`}>
                    {order.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt>العنوان</dt>
                <dd>
                  {order.address} — {order.city}، {order.governorate}
                </dd>
              </div>
              <div className="order-card__split">
                <div>
                  <dt>الإجمالي</dt>
                  <dd>{egp(order.total)}</dd>
                </div>
                <div>
                  <dt>التاريخ</dt>
                  <dd>{when(order.created_at)}</dd>
                </div>
              </div>
            </dl>

            <div className="order-card__actions">
              {(NEXT[order.status] ?? []).map((next) => (
                <button
                  key={next}
                  className="mini-btn"
                  disabled={busy === order.id}
                  onClick={() => setStatus(order.id, next)}
                >
                  {STATUS_LABEL[next]}
                </button>
              ))}
              <button className="mini-btn mini-btn--danger" disabled={busy === order.id} onClick={() => remove(order)}>
                حذف الطلب
              </button>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
