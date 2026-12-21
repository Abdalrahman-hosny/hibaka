import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { query } from "@/lib/db";

export const dynamic = "force-dynamic";

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\u0600-\u06FF]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

export async function POST(request: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "مش مسموح" }, { status: 401 });
  const body = await request.json().catch(() => ({}));
  const name = String(body.name_ar ?? "").trim();
  if (!name) return NextResponse.json({ error: "اسم القطعة مطلوب" }, { status: 400 });

  const price = Math.round(Number(body.price) * 100);
  const stock = Math.max(0, Math.round(Number(body.stock) || 0));
  const category = String(body.category_slug ?? "shirts");
  const image = String(body.image ?? "/img/p-cream-shirt.jpg");
  const description = String(body.description ?? "");
  const sizes = Array.isArray(body.sizes) && body.sizes.length ? body.sizes : ["S", "M", "L", "XL"];
  const colors = Array.isArray(body.colors) && body.colors.length ? body.colors : [{ name: "أساسي", hex: "#20242C" }];
  const slug = slugify(String(body.slug ?? name)) + "-" + Math.random().toString(36).slice(2, 5);

  const rows = await query<{ id: number }>(
    `insert into products (slug,name_ar,name_en,category_slug,price,description,images,colors,sizes,stock,sort)
     values ($1,$2,$3,$4,$5,$6,$7::jsonb,$8::jsonb,$9::jsonb,$10, (select coalesce(max(sort),0)+1 from products))
     returning id`,
    [slug, name, String(body.name_en ?? ""), category, price, description, JSON.stringify([image]), JSON.stringify(colors), JSON.stringify(sizes), stock]
  );
  return NextResponse.json({ ok: true, id: rows[0]?.id });
}
