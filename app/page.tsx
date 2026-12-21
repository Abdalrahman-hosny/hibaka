import Link from "next/link";
import Stage from "@/components/Stage";
import ProductCard from "@/components/ProductCard";
import { getCategories, getFeatured, getProducts } from "@/lib/catalog";

export const dynamic = "force-dynamic";

const CATEGORY_IMAGES: Record<string, string> = {
  hoodies: "/img/p-hoodie-heavy.jpg",
  tees: "/img/p-tee-240.jpg",
  pants: "/img/p-pants-wide.jpg",
  jackets: "/img/p-denim-jacket.jpg",
};

export default async function HomePage() {
  const [products, categories] = await Promise.all([getProducts(), getCategories()]);
  const featured = await getFeatured(1);
  const hero = featured[0] ?? products[0];
  const grid = products.filter((p) => p.id !== hero?.id).slice(0, 8);

  return (
    <>
      <section className="hero">
        <div className="wrap hero__grid">
          <div className="hero__copy">
            <div className="hero__kicker">
              <span>New drop — SS26</span>
              <i />
              <span>01 / 12</span>
            </div>

            <h1 className="hero__title">
              <span className="line">
                <span>لبس</span>
              </span>
              <span className="line">
                <span>
                  كل <em>يوم</em>
                </span>
              </span>
            </h1>

            <div>
              <p className="hero__sub">
                قطع أساسية بقَصّات واسعة وقماش تقيل — تيشيرتات وهوديز وبناطيل بتلبسها كل يوم، مش مرة في المناسبة.
              </p>

              <div className="hero__cta">
                <Link href="/shop" className="btn">
                  شوف الدروب
                </Link>
                <Link href="/story" className="btn btn--ghost">
                  مين إحنا
                </Link>
              </div>

              <div className="hero__meta">
                <div>
                  <b>450g</b>
                  قطن مبروم
                </div>
                <div>
                  <b>12</b>
                  قطعة في الدروب
                </div>
                <div>
                  <b>48h</b>
                  توصيل القاهرة والجيزة
                </div>
              </div>

              <div className="scroll-cue">
                <i />
                <span>Scroll</span>
              </div>
            </div>
          </div>

          <div className="hero__media">
            <img src="/img/hero.jpg" alt="تراك سوت من حِباكة" />
            <span className="hero__tag">Look 01 — Tracksuit</span>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          <span>HIBĀKA</span>
          <span><em>New drop</em></span>
          <span>Heavy cotton</span>
          <span><em>Made in Egypt</em></span>
          <span>Oversize fits</span>
          <span><em>Limited runs</em></span>
          <span>HIBĀKA</span>
          <span><em>New drop</em></span>
          <span>Heavy cotton</span>
          <span><em>Made in Egypt</em></span>
        </div>
      </div>

      {hero && (
        <section className="section">
          <div className="wrap">
            <Stage product={hero} />
          </div>
        </section>
      )}

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="grid-head">
            <h2 data-reveal>الأقسام</h2>
            <Link href="/shop" className="eyebrow" data-reveal>
              Shop all →
            </Link>
          </div>
          <div className="cats">
            {categories.map((cat, i) => (
              <Link key={cat.slug} href={`/shop?category=${cat.slug}`} className="cat" data-reveal data-delay={String(i % 4)}>
                <img src={CATEGORY_IMAGES[cat.slug] ?? "/img/e-studio.jpg"} alt={cat.name_ar} loading="lazy" />
                <span className="cat__label">
                  <strong>{cat.name_ar}</strong>
                  <span>0{i + 1}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="grid-head">
            <h2 data-reveal>وصل حديثًا</h2>
            <span className="eyebrow" data-reveal>
              {grid.length} pieces
            </span>
          </div>
          <div className="products">
            {grid.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap split">
          <div className="split__media">
            <img src="/img/e-studio.jpg" alt="ستوديو حِباكة" data-parallax="0.05" loading="lazy" />
          </div>
          <div className="split__copy">
            <span className="eyebrow">About</span>
            <h2 data-reveal>ملابس بتتعمل في مصر، ومصمّمة إنها تتلبس هنا.</h2>
            <p data-reveal data-delay="1">
              حِباكة براند ملابس مصري. بنعمل قطع أساسية — هودي، تيشيرت، بنطلون، جاكيت — بقَصّات واسعة وقماش تقيل، وبأسعار على قد
              الشغل اللي فيها.
            </p>
            <p data-reveal data-delay="1">
              بنشتري القماش من مصانع مصرية، بنخيط في ورش صغيرة، وبنطلع كل موديل بكمية محدودة. مفيش مخزون زيادة، ومفيش أسعار مبالغ
              فيها عشان ندفع لإعلانات.
            </p>
            <div className="stats" data-reveal data-delay="2">
              <div className="stat">
                <b>100%</b>
                <span>قطن مصري</span>
              </div>
              <div className="stat">
                <b>450g</b>
                <span>أثقل قماش عندنا</span>
              </div>
              <div className="stat">
                <b>14</b>
                <span>يوم استبدال</span>
              </div>
            </div>
            <div style={{ marginTop: 24 }} data-reveal data-delay="3">
              <Link href="/story" className="btn btn--ghost">
                اقرأ أكتر
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="band__bg">
          <img src="/img/t-texture.jpg" alt="" data-parallax="0.04" loading="lazy" />
        </div>
        <div className="wrap band__inner">
          <div>
            <span className="eyebrow" style={{ color: "var(--accent)" }}>
              The fabric
            </span>
            <h2 data-reveal>القماش هو الفرق. مش اللوجو.</h2>
          </div>
          <div>
            <p data-reveal>
              كل موديل بنختاره على القماش الأول: الوزن، الثبات بعد الغسيل، واللون اللي بيعيش. بعد كده بنشتغل على القَصّة.
            </p>
            <ul>
              <li data-reveal data-delay="1">قطن مبروم ٢٤٠–٤٥٠ جرام — تقيل، مش شفاف، ومش بيكرّمب</li>
              <li data-reveal data-delay="1">قَصّات واسعة ومستقيمة، مقاسات من S لـ XXL</li>
              <li data-reveal data-delay="2">طباعات سيلك سكرين بتعيش مع الغسيل</li>
              <li data-reveal data-delay="2">دفعات صغيرة — الموديل بيخلص ومش بيرجع بنفس اللون</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
