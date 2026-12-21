import { query } from "./db";
import { getCart, clearCart } from "./cart";
import { shippingFor } from "./money";

export type OrderInput = {
  customer_name: string;
  phone: string;
  email?: string;
  governorate: string;
  city: string;
  address: string;
  notes?: string;
};

export type OrderItem = {
  name_ar: string;
  image: string;
  size: string;
  color: string;
  qty: number;
  price: number;
};

export type Order = {
  id: number;
  number: string;
  customer_name: string;
  phone: string;
  email: string;
  governorate: string;
  city: string;
  address: string;
  notes: string;
  subtotal: number;
  shipping: number;
  total: number;
  status: string;
  payment_method: string;
  created_at: string;
  items?: OrderItem[];
};

function orderNumber(): string {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  const rand = Math.floor(Math.random() * 46656).toString(36).toUpperCase().padStart(3, "0");
  return `HB-${stamp}${rand}`;
}

export async function createOrder(input: OrderInput): Promise<{ ok: true; number: string } | { ok: false; error: string }> {
  const cart = await getCart();
  if (!cart.lines.length) return { ok: false, error: "السلة فاضية" };

  for (const line of cart.lines) {
    if (line.product.stock < line.qty) {
      return { ok: false, error: `الكمية المتاحة من «${line.product.name_ar}» أقل من المطلوب` };
    }
  }

  const subtotal = cart.subtotal;
  const shipping = shippingFor(subtotal);
  const total = subtotal + shipping;
  const number = orderNumber();

  const created = await query<{ id: number }>(
    `insert into orders (number, customer_name, phone, email, governorate, city, address, notes, subtotal, shipping, total)
     values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11) returning id`,
    [number, input.customer_name, input.phone, input.email ?? "", input.governorate, input.city, input.address, input.notes ?? "", subtotal, shipping, total]
  );
  const orderId = Number(created[0].id);

  for (const line of cart.lines) {
    await query(
      `insert into order_items (order_id, product_id, name_ar, image, size, color, qty, price)
       values ($1,$2,$3,$4,$5,$6,$7,$8)`,
      [orderId, line.product_id, line.product.name_ar, line.product.images[0] ?? "", line.size, line.color, line.qty, line.product.price]
    );
    await query("update products set stock = greatest(0, stock - $1) where id = $2", [line.qty, line.product_id]);
  }

  await clearCart();
  return { ok: true, number };
}

export async function getOrder(number: string): Promise<Order | null> {
  const rows = await query<Order>("select * from orders where number = $1 limit 1", [number]);
  if (!rows[0]) return null;
  const items = await query<OrderItem>(
    "select name_ar, image, size, color, qty, price from order_items where order_id = $1 order by id asc",
    [rows[0].id]
  );
  return { ...rows[0], items };
}

export async function listOrders(status?: string): Promise<Order[]> {
  const rows = status
    ? await query<Order>("select * from orders where status = $1 order by created_at desc limit 200", [status])
    : await query<Order>("select * from orders order by created_at desc limit 200");
  return rows;
}

export async function updateOrderStatus(id: number, status: string) {
  const allowed = ["new", "confirmed", "shipped", "done", "cancelled"];
  if (!allowed.includes(status)) return;
  await query("update orders set status = $1 where id = $2", [status, id]);
}

export async function deleteOrder(id: number) {
  await query("delete from order_items where order_id = $1", [id]);
  await query("delete from orders where id = $1", [id]);
}

export async function adminStats() {
  const [counts] = await query<{ orders: string; revenue: string; today: string; products: string; low: string }>(
    `select
       (select count(*)::text from orders) as orders,
       (select coalesce(sum(total),0)::text from orders where status <> 'cancelled') as revenue,
       (select count(*)::text from orders where created_at >= now() - interval '1 day') as today,
       (select count(*)::text from products where is_active = true) as products,
       (select count(*)::text from products where stock <= 3) as low`
  );
  return {
    orders: Number(counts?.orders ?? 0),
    revenue: Number(counts?.revenue ?? 0),
    today: Number(counts?.today ?? 0),
    products: Number(counts?.products ?? 0),
    low: Number(counts?.low ?? 0),
  };
}
