import { NextResponse } from "next/server";
import { adminPassword, setAdminCookie } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const password = String(body.password ?? "");
  if (password !== adminPassword()) {
    return NextResponse.json({ error: "كلمة السر غلط" }, { status: 401 });
  }
  await setAdminCookie();
  return NextResponse.json({ ok: true });
}
