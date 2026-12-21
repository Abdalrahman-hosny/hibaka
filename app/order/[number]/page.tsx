import Link from "next/link";
import { notFound } from "next/navigation";
import { getOrder } from "@/lib/orders";
import { formatPrice } from "@/lib/money";

export const dynamic = "force-dynamic";

export const metadata = { title: "تم الطلب | حِباكة" };

export default async function OrderPage({ params }: { params: Promise<{ number: string }> }) {
  const { number } = await params;
  const order = await getOrder(number);
  if (!order) notFound();

  return (
    <div className="wrap">
      <div className="page-head">
        <span className="eyebrow">تم الطلب</span>
        <h1>شكرًا يا {order.customer_name.split(" ")[0]} 🤍</h1>
        <p>
          طلبك رقم <b className="latin">{order.number}</b> وصلنا. هنكلمك على {order.phone} نأكد التوصيل.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: 40, paddingBottom: 100, alignItems: "start" }}>
        <div className="admin-card">
          <h3>القطع</h3>
          <div style={{ display: "grid", gap: 14 }}>
            {(order.items ?? []).map((item, i) => (
              <div key={i} style={{ display: "flex", gap: 12, alignItems: "center" }}>
                {item.image && <img src={item.image} alt="" style={{ width: 54, height: 68, objectFit: "cover" }} />}
                <div style={{ flex: 1, fontSize: 13 }}>
                  <div>{item.name_ar}</div>
                  <div style={{ color: "var(--ink-soft)", fontSize: 12 }}>
                    {item.size} · {item.color} · ×{item.qty}
                  </div>
                </div>
                <div style={{ fontSize: 13 }}>{formatPrice(item.price * item.qty)}</div>
              </div>
            ))}
          </div>
        </div>

        <aside className="admin-card">
          <h3>التوصيل</h3>
          <div style={{ fontSize: 13.5, display: "grid", gap: 8, color: "var(--ink-soft)" }}>
            <div>{order.customer_name}</div>
            <div>{order.phone}</div>
            <div>
              {order.address} — {order.city}، {order.governorate}
            </div>
          </div>
          <div className="totals" style={{ marginTop: 18 }}>
            <div>
              <span>المجموع</span>
              <span>{formatPrice(order.subtotal)}</span>
            </div>
            <div>
              <span>الشحن</span>
              <span>{order.shipping ? formatPrice(order.shipping) : "مجاني"}</span>
            </div>
            <div className="grand">
              <span>الإجمالي</span>
              <span>{formatPrice(order.total)}</span>
            </div>
          </div>
          <div style={{ marginTop: 20 }}>
            <Link href="/shop" className="btn btn--ghost btn--block">
              كمّل تسوق
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
