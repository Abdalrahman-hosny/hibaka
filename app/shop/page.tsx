import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { getCategories, getProducts } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "المتجر | حِباكة",
  description: "كل قطع حِباكة: جلابيات، كافتانات، قمصان وأساسيات من قطن وكتّان مصري.",
};

type Search = { category?: string; sort?: string };

export default async function ShopPage({ searchParams }: { searchParams: Promise<Search> }) {
  const params = await searchParams;
  const category = params.category;
  const sort = params.sort ?? "featured";

  const [products, categories] = await Promise.all([
    getProducts({ category, sort }),
    getCategories(),
  ]);
  const activeCat = categories.find((c) => c.slug === category);

  return (
    <div className="wrap">
      <div className="page-head">
        <span className="eyebrow">المتجر</span>
        <h1>{activeCat ? activeCat.name_ar : "كل القطع"}</h1>
        <p>
          {activeCat
            ? `قطع ${activeCat.name_ar} من التشكيلة الحالية — أقمشة طبيعية وقَصّات مريحة، بأعداد محدودة.`
            : "١٢ قطعة في التشكيلة الحالية. كل قطعة بأعداد محدودة، والأقمشة طبيعية بالكامل."}
        </p>
      </div>

      <div className="filters">
        <Link href="/shop" className="chip" data-active={!category}>
          الكل
        </Link>
        {categories.map((c) => (
          <Link key={c.slug} href={`/shop?category=${c.slug}`} className="chip" data-active={category === c.slug}>
            {c.name_ar}
          </Link>
        ))}
        <span style={{ flex: 1 }} />
        <Link href={`/shop?${category ? `category=${category}&` : ""}sort=price-asc`} className="chip" data-active={sort === "price-asc"}>
          الأرخص
        </Link>
        <Link href={`/shop?${category ? `category=${category}&` : ""}sort=price-desc`} className="chip" data-active={sort === "price-desc"}>
          الأغلى
        </Link>
        <Link href={`/shop?${category ? `category=${category}&` : ""}sort=new`} className="chip" data-active={sort === "new"}>
          الأحدث
        </Link>
      </div>

      <div className="products" style={{ paddingBottom: 80 }}>
        {products.map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} />
        ))}
      </div>

      {products.length === 0 && <p style={{ paddingBottom: 80 }}>مفيش قطع في القسم ده دلوقتي.</p>}
    </div>
  );
}
