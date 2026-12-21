import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { deleteOrder, updateOrderStatus } from "@/lib/orders";

export const dynamic = "force-dynamic";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return NextResponse.json({ error: "مش مسموح" }, { status: 401 });
  const { id } = await params;
  const body = await request.json().catch(() => ({}));
  await updateOrderStatus(Number(id), String(body.status ?? ""));
  return NextResponse.json({ ok: true });
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return NextResponse.json({ error: "مش مسموح" }, { status: 401 });
  const { id } = await params;
  const orderId = Number(id);
  if (!Number.isFinite(orderId) || orderId <= 0) {
    return NextResponse.json({ error: "طلب غير صالح" }, { status: 400 });
  }
  await deleteOrder(orderId);
  return NextResponse.json({ ok: true });
}
