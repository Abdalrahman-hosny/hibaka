import OrderTable from "@/components/admin/OrderTable";
import { listOrders } from "@/lib/orders";

export const dynamic = "force-dynamic";

export default async function AdminOrdersPage() {
  const orders = await listOrders();
  return (
    <div className="admin-card admin-orders">
      <h3>الطلبات ({orders.length})</h3>
      <OrderTable
        orders={orders.map((o) => ({
          id: o.id,
          number: o.number,
          customer_name: o.customer_name,
          phone: o.phone,
          governorate: o.governorate,
          city: o.city,
          address: o.address,
          total: o.total,
          status: o.status,
          created_at: String(o.created_at),
        }))}
      />
    </div>
  );
}
