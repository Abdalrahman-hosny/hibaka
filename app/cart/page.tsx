"use client";

import Link from "next/link";
import { useCart } from "@/components/CartProvider";

function egp(value: number) {
  return `${(value / 100).toLocaleString("en-US")} ج.م`;
}

export default function CartPage() {
  const { cart, setQty, busy } = useCart();
  const lines = cart?.lines ?? [];

  return (
    <div className="wrap">
      <div className="page-head">
        <span className="eyebrow">الحقيبة</span>
        <h1>حقيبتك</h1>
        <p>{lines.length ? `${cart?.count} قطعة جوه الحقيبة.` : "الحقيبة فاضية."}</p>
      </div>

      {lines.length === 0 ? (
        <div style={{ paddingBottom: 100 }}>
          <Link href="/shop" className="btn">
            اتفرج على التشكيلة
          </Link>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 0.6fr", gap: 40, paddingBottom: 100, alignItems: "start" }}>
          <div style={{ display: "grid", gap: 22 }}>
            {lines.map((line) => (
              <div key={line.id} className="line" style={{ gridTemplateColumns: "120px 1fr", borderBottom: "1px solid var(--line-soft)", paddingBottom: 18 }}>
                <img src={line.product.images[0]} alt={line.product.name_ar} style={{ width: 120, height: 150 }} />
                <div>
                  <h5 style={{ fontSize: 17 }}>{line.product.name_ar}</h5>
                  <small>
                    مقاس {line.size}
                    {line.color ? ` · ${line.color}` : ""}
                  </small>
                  <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 18 }}>
                    <div className="qty">
                      <button disabled={busy} onClick={() => setQty(line.id, line.qty - 1)}>−</button>
                      <span>{line.qty}</span>
                      <button disabled={busy} onClick={() => setQty(line.id, line.qty + 1)}>+</button>
                    </div>
                    <span style={{ fontSize: 14 }}>{egp(line.lineTotal)}</span>
                    <button
                      onClick={() => setQty(line.id, 0)}
                      style={{ background: "none", border: 0, fontSize: 12, color: "var(--ink-soft)", textDecoration: "underline" }}
                    >
                      شيلها
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside className="admin-card" style={{ position: "sticky", top: 96 }}>
            <h3>ملخص الطلب</h3>
            <div className="totals">
              <div>
                <span>المجموع</span>
                <span>{egp(cart?.subtotal ?? 0)}</span>
              </div>
              <div>
                <span>الشحن</span>
                <span>{cart?.shipping ? egp(cart.shipping) : "مجاني"}</span>
              </div>
              <div className="grand">
                <span>الإجمالي</span>
                <span>{egp(cart?.total ?? 0)}</span>
              </div>
            </div>
            <div style={{ marginTop: 20 }}>
              <Link href="/checkout" className="btn btn--block">
                إتمام الطلب
              </Link>
            </div>
            <p style={{ fontSize: 12, marginTop: 12 }}>الشحن مجاني فوق ٢٠٠٠ ج.م.</p>
          </aside>
        </div>
      )}
    </div>
  );
}
