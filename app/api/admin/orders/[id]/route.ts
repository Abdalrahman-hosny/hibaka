import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { updateOrderStatus } from "@/lib/orders";

export const dynamic = "force-dynamic";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return NextResponse.json({ error: "مش مسموح" }, { status: 401 });
  const { id } = await params;
  const body = await request.json().catch(() => ({}));
  await updateOrderStatus(Number(id), String(body.status ?? ""));
  return NextResponse.json({ ok: true });
}
