"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/components/CartProvider";

const GOVERNORATES = [
  "القاهرة", "الجيزة", "الإسكندرية", "القليوبية", "الدقهلية", "الشرقية", "الغربية", "المنوفية",
  "البحيرة", "كفر الشيخ", "دمياط", "بورسعيد", "الإسماعيلية", "السويس", "شمال سيناء", "جنوب سيناء",
  "الفيوم", "بني سويف", "المنيا", "أسيوط", "سوهاج", "قنا", "الأقصر", "أسوان", "البحر الأحمر",
  "الوادي الجديد", "مطروح",
];

function egp(value: number) {
  return `${(value / 100).toLocaleString("en-US")} ج.م`;
}

export default function CheckoutPage() {
  const { cart, refresh } = useCart();
  const router = useRouter();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const lines = cart?.lines ?? [];

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
      });
      const payload = await res.json();
      if (!res.ok) {
        setError(payload.error || "حصلت مشكلة، جرّب تاني.");
        setSubmitting(false);
        return;
      }
      await refresh();
      router.push(`/order/${payload.number}`);
    } catch {
      setError("الشبكة قطعت، جرّب تاني.");
      setSubmitting(false);
    }
  }

  if (lines.length === 0) {
    return (
      <div className="wrap">
        <div className="page-head">
          <h1>الحقيبة فاضية</h1>
          <p>ضيف قطعة الأول وبعدين نكمل الطلب.</p>
        </div>
        <div style={{ paddingBottom: 100 }}>
          <Link href="/shop" className="btn">اتفرج على التشكيلة</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="wrap">
      <div className="page-head">
        <span className="eyebrow">الدفع</span>
        <h1>إتمام الطلب</h1>
        <p>الدفع عند الاستلام في كل المحافظات. بياناتك بتتستخدم للتوصيل بس.</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: 40, paddingBottom: 100, alignItems: "start" }}>
        <form className="form" onSubmit={onSubmit}>
          {error && <div className="form-error">{error}</div>}
          <div className="field--row">
            <div className="field">
              <label htmlFor="name">الاسم بالكامل</label>
              <input id="name" name="customer_name" required placeholder="مثال: ياسمين محمود" />
            </div>
            <div className="field">
              <label htmlFor="phone">رقم الموبايل</label>
              <input id="phone" name="phone" required inputMode="tel" placeholder="01xxxxxxxxx" pattern="[0-9+\s-]{10,15}" />
            </div>
          </div>
          <div className="field">
            <label htmlFor="email">البريد الإلكتروني (اختياري)</label>
            <input id="email" name="email" type="email" placeholder="name@example.com" />
          </div>
          <div className="field--row">
            <div className="field">
              <label htmlFor="governorate">المحافظة</label>
              <select id="governorate" name="governorate" required defaultValue="">
                <option value="" disabled>اختار المحافظة</option>
                {GOVERNORATES.map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="city">المدينة / المركز</label>
              <input id="city" name="city" required placeholder="مثال: الفشن" />
            </div>
          </div>
          <div className="field">
            <label htmlFor="address">العنوان بالتفصيل</label>
            <textarea id="address" name="address" required placeholder="الشارع، رقم العمارة، الدور، علامة مميزة" />
          </div>
          <div className="field">
            <label htmlFor="notes">ملاحظات (اختياري)</label>
            <textarea id="notes" name="notes" placeholder="وقت التوصيل المناسب، أو أي حاجة تحب تقولها" />
          </div>

          <button className="btn" type="submit" disabled={submitting}>
            {submitting ? "بنأكد الطلب…" : "أكّد الطلب"}
          </button>
          <p style={{ fontSize: 12 }}>
            بتأكيد الطلب، أنت موافق على سياسة الشحن والاستبدال. مش بناخد أي دفع أونلاين.
          </p>
        </form>

        <aside className="admin-card">
          <h3>طلبك</h3>
          <div style={{ display: "grid", gap: 14 }}>
            {lines.map((line) => (
              <div key={line.id} style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <img src={line.product.images[0]} alt="" style={{ width: 54, height: 68, objectFit: "cover" }} />
                <div style={{ flex: 1, fontSize: 13 }}>
                  <div>{line.product.name_ar}</div>
                  <div style={{ color: "var(--ink-soft)", fontSize: 12 }}>
                    {line.size} · {line.color} · ×{line.qty}
                  </div>
                </div>
                <div style={{ fontSize: 13 }}>{egp(line.lineTotal)}</div>
              </div>
            ))}
          </div>
          <div className="totals" style={{ marginTop: 20 }}>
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
        </aside>
      </div>
    </div>
  );
}
