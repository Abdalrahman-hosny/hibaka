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

  return (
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
            <td style={{ fontSize: 12, color: "var(--ink-soft)" }}>{new Date(order.created_at).toLocaleDateString("ar-EG")}</td>
            <td>
              <span className={`pill pill--${order.status}`}>{STATUS_LABEL[order.status] ?? order.status}</span>
            </td>
            <td>
              <div className="row-actions">
                {(NEXT[order.status] ?? []).map((next) => (
                  <button key={next} className="mini-btn" disabled={busy === order.id} onClick={() => setStatus(order.id, next)}>
                    {STATUS_LABEL[next]}
                  </button>
                ))}
              </div>
            </td>
          </tr>
        ))}
        {orders.length === 0 && (
          <tr>
            <td colSpan={7} style={{ color: "var(--ink-soft)" }}>
              مفيش طلبات لسه.
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}
