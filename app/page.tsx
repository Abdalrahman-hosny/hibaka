import Link from "next/link";
import Stage from "@/components/Stage";
import ProductCard from "@/components/ProductCard";
import { getCategories, getFeatured, getProducts } from "@/lib/catalog";

export const dynamic = "force-dynamic";

const CATEGORY_IMAGES: Record<string, string> = {
  shirts: "/img/p-cream-shirt.jpg",
  galabiya: "/img/p-nile-robe.jpg",
  caftan: "/img/p-clay-caftan.jpg",
  essentials: "/img/p-tee.jpg",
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
              <span>تشكيلة الشتاء ٢٠٢٦</span>
              <i />
              <span className="latin">01 / 12</span>
            </div>

            <h1 className="hero__title">
              <span className="line">
                <span>حِباكة</span>
              </span>
              <span className="line">
                <span style={{ fontSize: "0.52em", color: "var(--ink-soft)" }}>نَسِيج مصري</span>
              </span>
            </h1>

            <p className="hero__sub">
              قطن وكتّان بيتزرع في مصر، بيتنسج ويتخاط في ورش صغيرة، وبيرجع لك بقَصّة تقدر تلبسها كل يوم — مش بس في المناسبات.
            </p>

            <div className="hero__cta">
              <Link href="/shop" className="btn">
                اتفرج على التشكيلة
              </Link>
              <Link href="/story" className="btn btn--ghost">
                الحكاية
              </Link>
            </div>

            <div className="scroll-cue">
              <i />
              <span>انزل تحت</span>
            </div>
          </div>

          <div className="hero__media">
            <div className="hero__frame">
              <img src="/img/e-karnak-black.jpg" alt="جلابية من حِباكة في معبد الكرنك" />
            </div>
            <div className="hero__tag">
              <b>№ 01</b>
              <span>جلابية النيلة — صباغة طبيعية</span>
            </div>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          <span>حِباكة</span>
          <span><em>قطن مصري</em></span>
          <span>تشكيلة الشتاء</span>
          <span><em>صباغة طبيعية</em></span>
          <span>شغل يد</span>
          <span><em>قطع محدودة</em></span>
          <span>حِباكة</span>
          <span><em>قطن مصري</em></span>
          <span>تشكيلة الشتاء</span>
          <span><em>صباغة طبيعية</em></span>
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
            <h2 data-reveal>اختار من اللي بتحبه</h2>
            <Link href="/shop" className="eyebrow" data-reveal>
              كل القطع ←
            </Link>
          </div>
          <div className="cats">
            {categories.map((cat, i) => (
              <Link key={cat.slug} href={`/shop?category=${cat.slug}`} className="cat" data-reveal data-delay={String(i % 3)}>
                <img src={CATEGORY_IMAGES[cat.slug] ?? "/img/e-rail.jpg"} alt={cat.name_ar} loading="lazy" />
                <span className="cat__label">
                  <strong>{cat.name_ar}</strong>
                  <span className="latin">{String(i + 1).padStart(2, "0")}</span>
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
              {grid.length} قطعة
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
            <img src="/img/e-three.jpg" alt="ثلاث ستات بجلابيات من حِباكة" data-parallax="0.05" loading="lazy" />
          </div>
          <div className="split__copy">
            <span className="eyebrow">الحكاية</span>
            <h2 data-reveal>كل قطعة بتبدأ من خيط، وبتخلص عند حد بيعرف يشتغل بإيده.</h2>
            <p data-reveal data-delay="1">
              حِباكة بدأت من سؤال بسيط: ليه الملابس المصرية الحلوة بتتلبس في الأفراح بس؟ القطن المصري بيتصدّر للعالم كله، وأحسن
              حاجة فيه بتتباع بره، وإحنا بنشتريها غالية ومصنوعة في مكان تاني.
            </p>
            <p data-reveal data-delay="1">
              بنشتغل مع ورش في المحلة وأخميم والقاهرة. قطع قليلة، أقمشة طبيعية، وصباغة بتعملها النيلة والشاي وقشور الرمان — من غير
              مواد كيميائية تقيلة.
            </p>
            <div className="stats" data-reveal data-delay="2">
              <div className="stat">
                <b>١٠٠٪</b>
                <span>قطن وكتّان مصري</span>
              </div>
              <div className="stat">
                <b>١٢</b>
                <span>ورشة بنشتغل معاها</span>
              </div>
              <div className="stat">
                <b>١٤</b>
                <span>يوم استبدال</span>
              </div>
            </div>
            <div style={{ marginTop: 30 }} data-reveal data-delay="3">
              <Link href="/story" className="btn btn--ghost">
                اقرأ الحكاية كاملة
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="band__bg">
          <img src="/img/t-pattern.jpg" alt="" data-parallax="0.04" loading="lazy" />
        </div>
        <div className="wrap band__inner">
          <div>
            <span className="eyebrow" style={{ color: "var(--sand)" }}>
              القماش
            </span>
            <h2 data-reveal>الخيط اللي بيفرق بين قطعة بتعيش وقطعة بتتنسي.</h2>
          </div>
          <div>
            <p data-reveal>
              بنختار القماش الأول وبعدين نفكر في الموديل. كل قماش عندنا معروف مصدره، ومعروف بيتغسل إزاي، وبيتحسن مع الوقت مش بيبوظ.
            </p>
            <ul>
              <li data-reveal data-delay="1">قطن مصري طويل التيلة — نعومة ومتانة أعلى من القطن العادي</li>
              <li data-reveal data-delay="1">كتّان مغسول مرتين — ناعم من أول لبسة</li>
              <li data-reveal data-delay="2">صباغة طبيعية بالنيلة والشاي — لون بيعيش وبيخف بجمال</li>
              <li data-reveal data-delay="2">قصّات مريحة على الجسم، مش ضيقة ومش واسعة بزيادة</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split split--flip">
          <div className="split__media">
            <img src="/img/e-rail.jpg" alt="جلابيات معلقة في ورشة" data-parallax="0.05" loading="lazy" />
          </div>
          <div className="split__copy">
            <span className="eyebrow">الشغل</span>
            <h2 data-reveal>بنعمل القطع على دفعات صغيرة، وبنخلص بسرعة.</h2>
            <p data-reveal data-delay="1">
              كل تشكيلة بتطلع بأعداد محدودة — من ٨ لـ ٣٠ قطعة في الموديل. لما القطعة تخلص، بنسيبها تخلص، لأن الورشة اللي بتعملها
              مش مصنع.
            </p>
            <p data-reveal data-delay="1">
              عشان كده لو عجبك حاجة، متستناش. ولو خلصت، سجّل بريدك وهنقولك أول ما ترجع.
            </p>
            <div style={{ marginTop: 28 }} data-reveal data-delay="2">
              <Link href="/shop" className="btn">
                شوف المتاح دلوقتي
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
