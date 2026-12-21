import Link from "next/link";
import { notFound } from "next/navigation";
import Gallery from "@/components/Gallery";
import BuyBox from "@/components/BuyBox";
import ProductCard from "@/components/ProductCard";
import { getProduct, getProducts } from "@/lib/catalog";
import { formatPrice } from "@/lib/money";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return { title: "القطعة غير موجودة | حِباكة" };
  return {
    title: `${product.name_ar} | حِباكة`,
    description: product.description.slice(0, 150),
    openGraph: { images: [product.images[0]] },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  const all = await getProducts();
  const related = all.filter((p) => p.id !== product.id && p.category_slug === product.category_slug).slice(0, 4);
  const fallback = all.filter((p) => p.id !== product.id).slice(0, 4);
  const suggestions = related.length ? related : fallback;

  return (
    <div className="wrap">
      <div style={{ paddingTop: 18, fontSize: 12, color: "var(--ink-soft)" }}>
        <Link href="/shop">المتجر</Link> / <span>{product.name_ar}</span>
      </div>

      <div className="pdp">
        <Gallery images={product.images} name={product.name_ar} />

        <div className="pdp__info">
          <div>
            <span className="eyebrow">{product.name_en}</span>
            <h1>{product.name_ar}</h1>
          </div>

          <div className="pdp__price">
            {formatPrice(product.price)}
            {product.compare_at && product.compare_at > product.price && <s>{formatPrice(product.compare_at)}</s>}
          </div>

          <p style={{ fontSize: 14.5 }}>{product.description}</p>

          <BuyBox product={product} />

          <Link href={`/try-on?product=${product.slug}`} className="btn btn--ghost btn--block">
            شوفها على صورتك
          </Link>

          <div className="spec">
            <div>
              <b>القماش:</b> {product.fabric}
            </div>
            <div>
              <b>العناية:</b> {product.care}
            </div>
            <div>
              <b>المقاسات المتاحة:</b> {product.sizes.join(" · ")}
            </div>
            <div>
              <b>المخزون:</b> {product.stock > 0 ? `${product.stock} قطعة متاحة` : "خلص من المخزن"}
            </div>
          </div>

          <div className="spec" id="shipping">
            <div>
              <b>الشحن:</b> ٧٠ ج.م لكل المحافظات، ومجاني فوق ٢٠٠٠ ج.م — التوصيل من ٢ لـ ٥ أيام عمل.
            </div>
            <div>
              <b>الدفع:</b> عند الاستلام، أو تحويل على فودافون كاش / إنستاباي.
            </div>
            <div>
              <b>الاستبدال:</b> ١٤ يوم بشرط إن القطعة ما اتلبستش واللزقة موجودة.
            </div>
          </div>
        </div>
      </div>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="grid-head">
          <h2 data-reveal>ممكن يعجبك كمان</h2>
          <Link href="/shop" className="eyebrow">
            كل القطع ←
          </Link>
        </div>
        <div className="products" style={{ paddingBottom: 60 }}>
          {suggestions.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>
    </div>
  );
}
