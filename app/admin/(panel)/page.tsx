import Link from "next/link";
import { adminStats, listOrders } from "@/lib/orders";
import { getProducts } from "@/lib/catalog";
import { formatPrice } from "@/lib/money";

export const dynamic = "force-dynamic";

const STATUS_LABEL: Record<string, string> = {
  new: "جديد",
  confirmed: "مؤكد",
  shipped: "اتشحن",
  done: "اتسلّم",
  cancelled: "ملغي",
};

export default async function AdminHome() {
  const [stats, orders, products] = await Promise.all([adminStats(), listOrders(), getProducts({ includeInactive: true })]);
  const low = products.filter((p) => p.stock <= 3);

  return (
    <>
      <div className="kpis">
        <div className="kpi">
          <b>{stats.orders}</b>
          <span>إجمالي الطلبات</span>
        </div>
        <div className="kpi">
          <b>{formatPrice(stats.revenue)}</b>
          <span>إجمالي المبيعات</span>
        </div>
        <div className="kpi">
          <b>{stats.today}</b>
          <span>طلبات آخر ٢٤ ساعة</span>
        </div>
        <div className="kpi">
          <b>{stats.low}</b>
          <span>قطع مخزونها قرب يخلص</span>
        </div>
      </div>

      <div className="admin-card">
        <h3>آخر الطلبات</h3>
        <table className="table">
          <thead>
            <tr>
              <th>رقم الطلب</th>
              <th>العميل</th>
              <th>المحافظة</th>
              <th>الإجمالي</th>
              <th>الحالة</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {orders.slice(0, 8).map((order) => (
              <tr key={order.id}>
                <td className="latin">{order.number}</td>
                <td>{order.customer_name}</td>
                <td>{order.governorate}</td>
                <td>{formatPrice(order.total)}</td>
                <td>
                  <span className={`pill pill--${order.status}`}>{STATUS_LABEL[order.status] ?? order.status}</span>
                </td>
                <td>
                  <Link href="/admin/orders" className="mini-btn">
                    التفاصيل
                  </Link>
                </td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr>
                <td colSpan={6} style={{ color: "var(--ink-soft)" }}>
                  مفيش طلبات لسه.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="admin-card">
        <h3>مخزون قرب يخلص</h3>
        <table className="table">
          <thead>
            <tr>
              <th>القطعة</th>
              <th>المقاسات</th>
              <th>المخزون</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {low.map((product) => (
              <tr key={product.id}>
                <td style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <img src={product.images[0]} alt="" />
                  {product.name_ar}
                </td>
                <td>{product.sizes.join(" · ")}</td>
                <td>{product.stock}</td>
                <td>
                  <Link href="/admin/products" className="mini-btn">
                    عدّل
                  </Link>
                </td>
              </tr>
            ))}
            {low.length === 0 && (
              <tr>
                <td colSpan={4} style={{ color: "var(--ink-soft)" }}>
                  كل القطع مخزونها تمام.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
