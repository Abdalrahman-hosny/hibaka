import { cookies } from "next/headers";
import { randomBytes } from "node:crypto";
import { query } from "./db";
import { getProductById, type Product } from "./catalog";
import { shippingFor } from "./money";

const COOKIE = "hibaka_cart";

export type CartLine = {
  id: number;
  product_id: number;
  size: string;
  color: string;
  qty: number;
  product: Product;
  lineTotal: number;
};

export type CartView = {
  token: string;
  lines: CartLine[];
  count: number;
  subtotal: number;
  shipping: number;
  total: number;
};

export async function readCartToken(): Promise<string | null> {
  const store = await cookies();
  return store.get(COOKIE)?.value ?? null;
}

export async function ensureCartToken(): Promise<string> {
  const store = await cookies();
  const existing = store.get(COOKIE)?.value;
  if (existing) {
    const found = await query<{ id: number }>("select id from carts where token = $1 limit 1", [existing]);
    if (found.length) return existing;
  }
  const token = randomBytes(18).toString("hex");
  await query("insert into carts (token) values ($1) on conflict (token) do nothing", [token]);
  store.set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 60,
  });
  return token;
}

async function cartId(token: string): Promise<number | null> {
  const rows = await query<{ id: number }>("select id from carts where token = $1 limit 1", [token]);
  return rows[0]?.id ?? null;
}

export async function getCart(): Promise<CartView> {
  const token = (await readCartToken()) ?? "";
  const empty: CartView = { token, lines: [], count: 0, subtotal: 0, shipping: 0, total: 0 };
  if (!token) return empty;
  const id = await cartId(token);
  if (!id) return empty;

  const rows = await query<{ id: number; product_id: number; size: string; color: string; qty: number }>(
    "select id, product_id, size, color, qty from cart_items where cart_id = $1 order by id asc",
    [id]
  );
  const lines: CartLine[] = [];
  for (const row of rows) {
    const product = await getProductById(Number(row.product_id));
    if (!product) continue;
    const qty = Number(row.qty);
    lines.push({
      id: Number(row.id),
      product_id: Number(row.product_id),
      size: row.size,
      color: row.color,
      qty,
      product,
      lineTotal: product.price * qty,
    });
  }
  const subtotal = lines.reduce((sum, l) => sum + l.lineTotal, 0);
  const shipping = shippingFor(subtotal);
  const count = lines.reduce((sum, l) => sum + l.qty, 0);
  return { token, lines, count, subtotal, shipping, total: subtotal + shipping };
}

export async function addToCart(productId: number, size: string, color: string, qty = 1) {
  const token = await ensureCartToken();
  const id = await cartId(token);
  if (!id) throw new Error("cart");
  const existing = await query<{ id: number; qty: number }>(
    "select id, qty from cart_items where cart_id = $1 and product_id = $2 and size = $3 and color = $4 limit 1",
    [id, productId, size, color]
  );
  if (existing.length) {
    await query("update cart_items set qty = $1 where id = $2", [Math.min(99, Number(existing[0].qty) + qty), existing[0].id]);
  } else {
    await query(
      "insert into cart_items (cart_id, product_id, size, color, qty) values ($1,$2,$3,$4,$5)",
      [id, productId, size, color, Math.min(99, Math.max(1, qty))]
    );
  }
}

export async function setQty(lineId: number, qty: number) {
  const token = await readCartToken();
  if (!token) return;
  const id = await cartId(token);
  if (!id) return;
  if (qty <= 0) {
    await query("delete from cart_items where id = $1 and cart_id = $2", [lineId, id]);
  } else {
    await query("update cart_items set qty = $1 where id = $2 and cart_id = $3", [Math.min(99, qty), lineId, id]);
  }
}

export async function clearCart() {
  const token = await readCartToken();
  if (!token) return;
  const id = await cartId(token);
  if (!id) return;
  await query("delete from cart_items where cart_id = $1", [id]);
}
