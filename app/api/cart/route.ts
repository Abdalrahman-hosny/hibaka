import { NextResponse } from "next/server";
import { getCart, addToCart, setQty } from "@/lib/cart";

export const dynamic = "force-dynamic";

export async function GET() {
  const cart = await getCart();
  return NextResponse.json(cart);
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const productId = Number(body.productId);
  const size = String(body.size ?? "M").slice(0, 12);
  const color = String(body.color ?? "").slice(0, 40);
  const qty = Math.max(1, Math.min(20, Number(body.qty) || 1));
  if (!productId) return NextResponse.json({ error: "منتج غير معروف" }, { status: 400 });
  await addToCart(productId, size, color, qty);
  return NextResponse.json(await getCart());
}

export async function PATCH(request: Request) {
  const body = await request.json().catch(() => ({}));
  const lineId = Number(body.lineId);
  const qty = Number(body.qty);
  if (!lineId || Number.isNaN(qty)) return NextResponse.json({ error: "طلب غير صالح" }, { status: 400 });
  await setQty(lineId, qty);
  return NextResponse.json(await getCart());
}
