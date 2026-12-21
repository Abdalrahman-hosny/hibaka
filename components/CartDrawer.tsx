"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";

export type CartData = {
  count: number;
  subtotal: number;
  shipping: number;
  total: number;
  lines: {
    id: number;
    size: string;
    color: string;
    qty: number;
    lineTotal: number;
    product: { id: number; slug: string; name_ar: string; price: number; images: string[] };
  }[];
};

function egp(value: number) {
  return `${(value / 100).toLocaleString("en-US")} ج.م`;
}

export default function CartDrawer() {
  const { cart, open, closeCart, setQty, busy } = useCart();
  const lines = cart?.lines ?? [];

  return (
    <>
      <div className={`drawer-backdrop ${open ? "open" : ""}`} onClick={closeCart} aria-hidden={!open} />
      <aside className={`drawer ${open ? "open" : ""}`} aria-label="حقيبة المشتريات" aria-hidden={!open}>
        <div className="drawer__head">
          <h3>الحقيبة {cart?.count ? `(${cart.count})` : ""}</h3>
          <button className="icon-btn" onClick={closeCart} aria-label="إغلاق">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="drawer__body">
          {lines.length === 0 && (
            <div style={{ display: "grid", gap: 16, paddingTop: 20 }}>
              <p style={{ fontSize: 14 }}>الحقيبة فاضية لحد دلوقتي.</p>
              <Link href="/shop" className="btn btn--ghost" onClick={closeCart}>
                اتفرج على التشكيلة
              </Link>
            </div>
          )}

          {lines.map((line) => (
            <div className="line" key={line.id}>
              <img src={line.product.images[0]} alt={line.product.name_ar} />
              <div>
                <h5>{line.product.name_ar}</h5>
                <small>
                  مقاس {line.size}
                  {line.color ? ` · ${line.color}` : ""}
                </small>
                <div className="qty">
                  <button disabled={busy} onClick={() => setQty(line.id, line.qty - 1)} aria-label="أقل">
                    −
                  </button>
                  <span>{line.qty}</span>
                  <button disabled={busy} onClick={() => setQty(line.id, line.qty + 1)} aria-label="أكتر">
                    +
                  </button>
                </div>
                <div style={{ marginTop: 6, fontSize: 13 }}>{egp(line.lineTotal)}</div>
              </div>
            </div>
          ))}
        </div>

        {lines.length > 0 && (
          <div className="drawer__foot">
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
            <Link href="/checkout" className="btn btn--block" onClick={closeCart}>
              إتمام الطلب
            </Link>
            <Link
              href="/cart"
              onClick={closeCart}
              style={{ fontSize: 12.5, textAlign: "center", color: "var(--ink-soft)" }}
            >
              شوف الحقيبة كاملة
            </Link>
          </div>
        )}
      </aside>
    </>
  );
}
