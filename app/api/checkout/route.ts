import { NextResponse } from "next/server";
import { z } from "zod";
import { createOrder } from "@/lib/orders";

export const dynamic = "force-dynamic";

const schema = z.object({
  customer_name: z.string().trim().min(3, "الاسم قصير أوي").max(80),
  phone: z.string().trim().regex(/^[0-9+\s-]{10,15}$/, "رقم الموبايل مش مظبوط"),
  email: z.string().trim().email("البريد مش مظبوط").optional().or(z.literal("")),
  governorate: z.string().trim().min(2, "اختار المحافظة"),
  city: z.string().trim().min(2, "اكتب المدينة"),
  address: z.string().trim().min(8, "العنوان مش كامل"),
  notes: z.string().trim().max(400).optional().or(z.literal("")),
});

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "بيانات ناقصة" }, { status: 400 });
  }
  const result = await createOrder(parsed.data);
  if (!result.ok) return NextResponse.json({ error: result.error }, { status: 400 });
  return NextResponse.json({ number: result.number });
}
