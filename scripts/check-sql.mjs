import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";

const src = readFileSync(new URL("../lib/schema.ts", import.meta.url), "utf8");
const sql = src.slice(src.indexOf("`") + 1, src.lastIndexOf("`"));

const db = new PGlite();
await db.exec(sql);
console.log("schema ok");

await db.query(
  `insert into products (slug,name_ar,name_en,category_slug,price,compare_at,description,fabric,care,images,colors,sizes,stock,featured,sort)
   values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10::jsonb,$11::jsonb,$12::jsonb,$13,$14,$15)`,
  ["x", "جلابية", "Galabiya", "galabiya", 185000, null, "وصف", "قطن", "غسيل", JSON.stringify(["/img/a.jpg"]), JSON.stringify([{ name: "نيلي", hex: "#1B2E52" }]), JSON.stringify(["S", "M"]), 5, true, 1]
);

const [p] = (await db.query("select * from products")).rows;
console.log("product:", p.name_ar, p.price, p.images, p.sizes);

await db.query("insert into carts (token) values ($1) on conflict (token) do nothing", ["tok"]);
const [cart] = (await db.query("select id from carts where token = $1", ["tok"])).rows;
await db.query("insert into cart_items (cart_id, product_id, size, color, qty) values ($1,$2,$3,$4,$5)", [cart.id, p.id, "M", "نيلي", 2]);
const lines = (await db.query("select id, product_id, size, color, qty from cart_items where cart_id = $1 order by id asc", [cart.id])).rows;
console.log("cart lines:", lines.length);

const [order] = (await db.query(
  `insert into orders (number, customer_name, phone, email, governorate, city, address, notes, subtotal, shipping, total)
   values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11) returning id`,
  ["HB-TEST01", "ياسمين", "01012345678", "", "بني سويف", "الفشن", "شارع الجمهورية", "", 370000, 0, 370000]
)).rows;
await db.query(
  `insert into order_items (order_id, product_id, name_ar, image, size, color, qty, price) values ($1,$2,$3,$4,$5,$6,$7,$8)`,
  [order.id, p.id, p.name_ar, "/img/a.jpg", "M", "نيلي", 2, 185000]
);
await db.query("update products set stock = greatest(0, stock - $1) where id = $2", [2, p.id]);
const stats = (await db.query(
  `select (select count(*)::text from orders) as orders,
          (select coalesce(sum(total),0)::text from orders where status <> 'cancelled') as revenue,
          (select count(*)::text from orders where created_at >= now() - interval '1 day') as today,
          (select count(*)::text from products where is_active = true) as products,
          (select count(*)::text from products where stock <= 3) as low`
)).rows[0];
console.log("stats:", stats);
const items = (await db.query("select name_ar, qty, price from order_items where order_id = $1 order by id asc", [order.id])).rows;
console.log("items:", items);
console.log("ALL OK");
