"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type ProductRow = {
  id: number;
  name_ar: string;
  slug: string;
  category_slug: string;
  price: number;
  stock: number;
  images: string[];
  is_active: boolean;
};

const IMAGES = [
  "/img/p-cream-shirt.jpg",
  "/img/p-nile-robe.jpg",
  "/img/p-white-shirt.jpg",
  "/img/p-tee.jpg",
  "/img/p-clay-caftan.jpg",
  "/img/p-sky-caftan.jpg",
  "/img/p-embroidered.jpg",
  "/img/p-abaya.jpg",
  "/img/p-black-kaftan.jpg",
  "/img/p-sand-galabiya.jpg",
  "/img/p-ivory-thobe.jpg",
  "/img/p-plum-robe.jpg",
];

const CATEGORIES = [
  { slug: "shirts", name: "قمصان" },
  { slug: "galabiya", name: "جلابيات" },
  { slug: "caftan", name: "كافتانات" },
  { slug: "essentials", name: "أساسيات" },
];

function egp(value: number) {
  return `${(value / 100).toLocaleString("en-US")} ج.م`;
}

export default function ProductTable({ products }: { products: ProductRow[] }) {
  const router = useRouter();
  const [busy, setBusy] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");

  async function patch(id: number, payload: Record<string, unknown>) {
    setBusy(id);
    await fetch(`/api/admin/products/${id}`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
    setBusy(null);
    router.refresh();
  }

  async function remove(id: number) {
    if (!confirm("متأكد إنك عايز تحذف القطعة؟")) return;
    setBusy(id);
    await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    setBusy(null);
    router.refresh();
  }

  async function create(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    const payload = {
      name_ar: String(form.get("name_ar") ?? ""),
      price: Number(form.get("price") ?? 0),
      stock: Number(form.get("stock") ?? 0),
      category_slug: String(form.get("category_slug") ?? "shirts"),
      image: String(form.get("image") ?? IMAGES[0]),
      description: String(form.get("description") ?? ""),
      sizes: ["S", "M", "L", "XL"],
      colors: [{ name: "أساسي", hex: "#20242C" }],
    };
    const res = await fetch("/api/admin/products", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? "حصلت مشكلة");
      return;
    }
    setShowForm(false);
    router.refresh();
  }

  return (
    <>
      <div className="admin-card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <h3 style={{ margin: 0 }}>المنتجات ({products.length})</h3>
          <button className="mini-btn" onClick={() => setShowForm((v) => !v)}>
            {showForm ? "إغلاق" : "+ قطعة جديدة"}
          </button>
        </div>

        {showForm && (
          <form className="form" onSubmit={create} style={{ marginBottom: 24, borderBottom: "1px solid var(--line-soft)", paddingBottom: 24 }}>
            {error && <div className="form-error">{error}</div>}
            <div className="field--row">
              <div className="field">
                <label>اسم القطعة</label>
                <input name="name_ar" required placeholder="مثال: جلابية الكتان" />
              </div>
              <div className="field">
                <label>القسم</label>
                <select name="category_slug" defaultValue="galabiya">
                  {CATEGORIES.map((c) => (
                    <option key={c.slug} value={c.slug}>{c.name}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="field--row">
              <div className="field">
                <label>السعر (ج.م)</label>
                <input name="price" type="number" min="1" step="1" required placeholder="1250" />
              </div>
              <div className="field">
                <label>المخزون</label>
                <input name="stock" type="number" min="0" step="1" required placeholder="10" />
              </div>
            </div>
            <div className="field">
              <label>الصورة</label>
              <select name="image" defaultValue={IMAGES[0]}>
                {IMAGES.map((src) => (
                  <option key={src} value={src}>{src.replace("/img/", "")}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label>الوصف</label>
              <textarea name="description" placeholder="وصف قصير للقطعة" />
            </div>
            <button className="btn" type="submit">أضف القطعة</button>
          </form>
        )}

        <table className="table">
          <thead>
            <tr>
              <th>القطعة</th>
              <th>القسم</th>
              <th>السعر</th>
              <th>المخزون</th>
              <th>ظاهرة؟</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <img src={product.images[0]} alt="" />
                  <span>{product.name_ar}</span>
                </td>
                <td>{CATEGORIES.find((c) => c.slug === product.category_slug)?.name ?? product.category_slug}</td>
                <td>
                  <input
                    defaultValue={(product.price / 100).toFixed(0)}
                    style={{ width: 90, height: 34, border: "1px solid var(--line)", padding: "0 8px" }}
                    onBlur={(e) => {
                      const value = Number(e.target.value);
                      if (value && value * 100 !== product.price) patch(product.id, { price: value });
                    }}
                  />
                  <div style={{ fontSize: 11, color: "var(--ink-soft)" }}>{egp(product.price)}</div>
                </td>
                <td>
                  <input
                    defaultValue={product.stock}
                    style={{ width: 70, height: 34, border: "1px solid var(--line)", padding: "0 8px" }}
                    onBlur={(e) => {
                      const value = Number(e.target.value);
                      if (value !== product.stock) patch(product.id, { stock: value });
                    }}
                  />
                </td>
                <td>
                  <button className="mini-btn" disabled={busy === product.id} onClick={() => patch(product.id, { is_active: !product.is_active })}>
                    {product.is_active ? "ظاهرة" : "مخفية"}
                  </button>
                </td>
                <td>
                  <button className="mini-btn" disabled={busy === product.id} onClick={() => remove(product.id)}>
                    حذف
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
