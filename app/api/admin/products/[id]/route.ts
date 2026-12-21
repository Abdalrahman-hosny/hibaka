import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { query } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return NextResponse.json({ error: "مش مسموح" }, { status: 401 });
  const { id } = await params;
  const body = await request.json().catch(() => ({}));
  const productId = Number(id);
  if (!productId) return NextResponse.json({ error: "منتج غير معروف" }, { status: 400 });

  if (body.price !== undefined) {
    await query("update products set price = $1 where id = $2", [Math.round(Number(body.price) * 100), productId]);
  }
  if (body.stock !== undefined) {
    await query("update products set stock = $1 where id = $2", [Math.max(0, Math.round(Number(body.stock))), productId]);
  }
  if (body.is_active !== undefined) {
    await query("update products set is_active = $1 where id = $2", [Boolean(body.is_active), productId]);
  }
  return NextResponse.json({ ok: true });
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return NextResponse.json({ error: "مش مسموح" }, { status: 401 });
  const { id } = await params;
  await query("delete from products where id = $1", [Number(id)]);
  return NextResponse.json({ ok: true });
}
