import { query } from "./db";

export type Product = {
  id: number;
  slug: string;
  name_ar: string;
  name_en: string;
  category_slug: string;
  price: number;
  compare_at: number | null;
  description: string;
  fabric: string;
  care: string;
  images: string[];
  colors: { name: string; hex: string }[];
  sizes: string[];
  stock: number;
  featured: boolean;
  is_active: boolean;
  sort: number;
};

export type Category = { slug: string; name_ar: string; sort: number };

type RawProduct = Omit<Product, "images" | "colors" | "sizes"> & {
  images: unknown;
  colors: unknown;
  sizes: unknown;
};

function normalise(row: RawProduct): Product {
  return {
    ...row,
    price: Number(row.price),
    compare_at: row.compare_at == null ? null : Number(row.compare_at),
    stock: Number(row.stock),
    images: Array.isArray(row.images) ? (row.images as string[]) : JSON.parse(String(row.images ?? "[]")),
    colors: Array.isArray(row.colors) ? (row.colors as { name: string; hex: string }[]) : JSON.parse(String(row.colors ?? "[]")),
    sizes: Array.isArray(row.sizes) ? (row.sizes as string[]) : JSON.parse(String(row.sizes ?? "[]")),
  };
}

export async function getCategories(): Promise<Category[]> {
  return query<Category>("select slug, name_ar, sort from categories order by sort asc");
}

export async function getProducts(opts: { category?: string; sort?: string; includeInactive?: boolean } = {}): Promise<Product[]> {
  const where: string[] = [];
  const params: unknown[] = [];
  if (!opts.includeInactive) where.push("is_active = true");
  if (opts.category) {
    params.push(opts.category);
    where.push(`category_slug = $${params.length}`);
  }
  const order =
    opts.sort === "price-asc" ? "price asc" :
    opts.sort === "price-desc" ? "price desc" :
    opts.sort === "new" ? "created_at desc, id desc" :
    "sort asc, id asc";
  const rows = await query<RawProduct>(
    `select * from products ${where.length ? `where ${where.join(" and ")}` : ""} order by ${order}`,
    params
  );
  return rows.map(normalise);
}

export async function getProduct(slug: string): Promise<Product | null> {
  const rows = await query<RawProduct>("select * from products where slug = $1 limit 1", [slug]);
  return rows[0] ? normalise(rows[0]) : null;
}

export async function getProductById(id: number): Promise<Product | null> {
  const rows = await query<RawProduct>("select * from products where id = $1 limit 1", [id]);
  return rows[0] ? normalise(rows[0]) : null;
}

export async function getFeatured(limit = 6): Promise<Product[]> {
  const rows = await query<RawProduct>(
    "select * from products where is_active = true order by featured desc, sort asc limit $1",
    [limit]
  );
  return rows.map(normalise);
}
