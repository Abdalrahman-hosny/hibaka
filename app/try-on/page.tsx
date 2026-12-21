import Link from "next/link";
import TryOn from "@/components/TryOn";
import { getProducts } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "شوفها عليك | حِباكة",
  description: "ارفع صورتك وشوف القطعة عليها — كل حاجة بتتحصل على جهازك، مفيش صور بتترفع على أي سيرفر.",
};

export default async function TryOnPage({ searchParams }: { searchParams: Promise<{ product?: string }> }) {
  const params = await searchParams;
  const products = await getProducts();

  return (
    <div className="wrap">
      <div className="page-head">
        <span className="eyebrow">استوديو حِباكة</span>
        <h1>شوفها عليك</h1>
        <p>
          ارفع صورة ليك، اختار القطعة، وحرّكها على جسمك بالحجم واللف اللي تحبه. بعد كده نزّل الصورة أو ابعتها لحد.
        </p>
      </div>

      <TryOn
        initialSlug={params.product}
        products={products.map((p) => ({
          slug: p.slug,
          name_ar: p.name_ar,
          image: p.images[0],
          images: p.images,
          colors: p.colors,
        }))}
      />

      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", paddingBlock: 40 }}>
        <Link href="/shop" className="btn btn--ghost">اتفرج على التشكيلة</Link>
        <Link href="/story#size" className="btn btn--ghost">دليل المقاسات</Link>
      </div>
    </div>
  );
}
