import { rawQuery as query } from "./db";

type Seed = {
  slug: string; name_ar: string; name_en: string; category_slug: string;
  price: number; compare_at?: number; description: string; fabric: string; care: string;
  images: string[]; colors: { name: string; hex: string }[]; sizes: string[];
  stock: number; featured?: boolean; sort: number;
};

const CATEGORIES = [
  { slug: "hoodies", name_ar: "هوديز", sort: 1 },
  { slug: "tees", name_ar: "تيشيرتات", sort: 2 },
  { slug: "pants", name_ar: "بناطيل", sort: 3 },
  { slug: "jackets", name_ar: "جاكيتات", sort: 4 },
];

const BLACK = { name: "أسود", hex: "#0b0b0c" };
const BONE = { name: "أوف وايت", hex: "#efede6" };
const GREY = { name: "رمادي", hex: "#9a9a94" };
const ORANGE = { name: "برتقالي", hex: "#ff4a17" };
const OLIVE = { name: "زيتي", hex: "#4b4b33" };
const NAVY = { name: "كحلي", hex: "#1a2233" };

const PRODUCTS: Seed[] = [
  {
    slug: "oversize-hoodie", name_ar: "هودي أوفرسايز", name_en: "Oversize Hoodie",
    category_slug: "hoodies", price: 145000, compare_at: 165000,
    description: "قطن تقيل ٤٥٠ جرام، قَصّة واسعة من غير ما تبقى شنطة. الكابوشة مبطّنة والقَصّة بتنزل تحت الوسط بشوية.",
    fabric: "قطن مبروم ١٠٠٪ — ٤٥٠ جرام", care: "غسيل بارد على ٣٠، مقلوب، من غير مكواة على الطبعة",
    images: ["/img/p-hoodie-heavy.jpg", "/img/p-hoodie-black.jpg"],
    colors: [BLACK, BONE, OLIVE], sizes: ["S", "M", "L", "XL", "XXL"], stock: 26, featured: true, sort: 1,
  },
  {
    slug: "zip-hoodie", name_ar: "هودي زيبر", name_en: "Zip Hoodie",
    category_slug: "hoodies", price: 165000,
    description: "زيبر كامل بسحّاب معدني تقيل، وجيوب على الجنب. نفس القماش التقيل بس بقَصّة أقرب للجسم.",
    fabric: "قطن مبروم ٤٠٠ جرام", care: "غسيل على ٣٠، سحّاب مقفول",
    images: ["/img/p-hoodie-zip.jpg", "/img/p-hoodie-heavy.jpg"],
    colors: [GREY, BLACK, ORANGE], sizes: ["S", "M", "L", "XL"], stock: 18, featured: true, sort: 2,
  },
  {
    slug: "heavy-tee", name_ar: "تيشيرت قطن ٢٤٠", name_en: "Heavyweight Tee",
    category_slug: "tees", price: 65000,
    description: "تيشيرت ٢٤٠ جرام يقف لوحده، رقبة مضلّعة مش بترتخي بعد الغسيل. القَصّة مستقيمة والأكتاف مظبوطة.",
    fabric: "قطن مصري ١٠٠٪ — ٢٤٠ جرام", care: "غسيل على ٤٠، تنشيف في الهوا",
    images: ["/img/p-tee-240.jpg", "/img/p-tee-pack.jpg"],
    colors: [BONE, BLACK, GREY], sizes: ["S", "M", "L", "XL", "XXL"], stock: 42, featured: true, sort: 3,
  },
  {
    slug: "graphic-tee", name_ar: "تيشيرت جرافيك", name_en: "Graphic Tee",
    category_slug: "tees", price: 75000,
    description: "طبعة سيلك سكرين على تيشيرت ٢٤٠ جرام. الطبعة بتبقى أنعم مع الغسيل وبتفضل مكانها.",
    fabric: "قطن ١٠٠٪ — سيلك سكرين", care: "اغسله مقلوب، ماء بارد، من غير مجفف",
    images: ["/img/p-tee-graphic.jpg", "/img/p-tee-240.jpg"],
    colors: [BONE, BLACK], sizes: ["S", "M", "L", "XL"], stock: 30, featured: true, sort: 4,
  },
  {
    slug: "tee-pack", name_ar: "باك تيشيرتات (٢)", name_en: "Two-Pack Tees",
    category_slug: "tees", price: 110000, compare_at: 130000,
    description: "اتنين تيشيرت ٢٤٠ جرام: أسود وأوف وايت. الباك بيوفر ٢٠ ج.م عن سعر الاتنين لوحدهم.",
    fabric: "قطن ١٠٠٪ — ٢٤٠ جرام", care: "غسيل على ٤٠",
    images: ["/img/p-tee-pack.jpg", "/img/p-tee-graphic.jpg"],
    colors: [BONE, BLACK], sizes: ["S", "M", "L", "XL"], stock: 24, sort: 5,
  },
  {
    slug: "denim-jacket", name_ar: "جاكيت دنيم", name_en: "Denim Jacket",
    category_slug: "jackets", price: 195000,
    description: "دنيم ١٤ أونصة، غسيل خفيف عشان اللون يبان طبيعي مش صناعي. أزرار نحاس وقَصّة مربعة.",
    fabric: "دنيم قطن ١٤ أونصة", care: "اغسله نادرًا، ماء بارد، مقلوب",
    images: ["/img/p-denim-jacket.jpg", "/img/e-denim.jpg"],
    colors: [{ name: "أزرق دنيم", hex: "#3b5a7a" }, BLACK], sizes: ["S", "M", "L", "XL"], stock: 14, featured: true, sort: 6,
  },
  {
    slug: "wide-pants", name_ar: "بنطلون واسع", name_en: "Wide-Leg Pants",
    category_slug: "pants", price: 125000,
    description: "بنطلون واسع من الوسط للرجل، قماش تقيل بيقع مظبوط ومش بيكرّمب. حزام داخلي بيظبط الوسط.",
    fabric: "قطن تويل ١٠٠٪", care: "غسيل على ٣٠، كي بحرارة متوسطة",
    images: ["/img/p-pants-wide.jpg", "/img/p-pants-parachute.jpg"],
    colors: [OLIVE, BLACK, GREY], sizes: ["S", "M", "L", "XL"], stock: 22, featured: true, sort: 7,
  },
  {
    slug: "cargo-pants", name_ar: "بنطلون كارجو", name_en: "Cargo Pants",
    category_slug: "pants", price: 115000,
    description: "كارجو بجيوب على الجنب وحزام عند الكعب. القماش قطني متين وشغّال طول السنة.",
    fabric: "قطن ريبستوب", care: "غسيل على ٤٠",
    images: ["/img/p-pants-cargo.jpg", "/img/p-pants-wide.jpg"],
    colors: [{ name: "بيج", hex: "#c9b79a" }, OLIVE, BLACK], sizes: ["S", "M", "L", "XL", "XXL"], stock: 20, sort: 8,
  },
  {
    slug: "parachute-pants", name_ar: "بنطلون باراشوت", name_en: "Parachute Pants",
    category_slug: "pants", price: 135000,
    description: "باراشوت نايلون خفيف بصوت القماش المميز، برباط عند الوسط والكعب. أخف من الكارجو وبيكرّمب أقل.",
    fabric: "نايلون خفيف", care: "غسيل على ٣٠، من غير مكواة ساخنة",
    images: ["/img/p-pants-parachute.jpg", "/img/p-pants-cargo.jpg"],
    colors: [BLACK, OLIVE, GREY], sizes: ["S", "M", "L", "XL"], stock: 16, sort: 9,
  },
  {
    slug: "tracksuit", name_ar: "تراك سوت", name_en: "Tracksuit",
    category_slug: "hoodies", price: 210000,
    description: "طقم كامل — هودي وبنطلون من نفس القماش. القَصّة واسعة ومريحة، واللون أسود مطفي مش لامع.",
    fabric: "قطن مخلوط — ٣٨٠ جرام", care: "غسيل على ٣٠، مقلوب",
    images: ["/img/p-tracksuit.jpg", "/img/p-hoodie-black.jpg"],
    colors: [BLACK, NAVY], sizes: ["S", "M", "L", "XL"], stock: 12, sort: 10,
  },
  {
    slug: "overshirt", name_ar: "أوفرشيرت", name_en: "Overshirt",
    category_slug: "jackets", price: 95000,
    description: "قميص تقيل بيتلبس جاكيت — فوق تيشيرت في الشتا وفوقه لوحده في الربيع. جيوب على الصدر.",
    fabric: "قطن تويل خفيف", care: "غسيل على ٣٠",
    images: ["/img/p-overshirt.jpg", "/img/e-look.jpg"],
    colors: [{ name: "نقشة", hex: "#6d5b4a" }, BLACK], sizes: ["S", "M", "L", "XL"], stock: 18, sort: 11,
  },
  {
    slug: "black-hoodie", name_ar: "هودي أسود أساسي", name_en: "Core Black Hoodie",
    category_slug: "hoodies", price: 135000,
    description: "الهودي الأساسي: أسود مطفي، قَصّة مستقيمة، من غير طبعة. الحاجة اللي بتلبسها كل يوم.",
    fabric: "قطن مبروم ٤٢٠ جرام", care: "غسيل على ٣٠",
    images: ["/img/p-hoodie-black.jpg", "/img/p-hoodie-heavy.jpg"],
    colors: [BLACK, GREY], sizes: ["S", "M", "L", "XL", "XXL"], stock: 34, sort: 12,
  },
];

export async function seedIfEmpty() {
  const existing = await query<{ c: string }>("select count(*)::text as c from products");
  if (existing[0] && Number(existing[0].c) > 0) return;

  for (const c of CATEGORIES) {
    await query("insert into categories (slug, name_ar, sort) values ($1,$2,$3) on conflict (slug) do nothing", [c.slug, c.name_ar, c.sort]);
  }
  for (const p of PRODUCTS) {
    await query(
      `insert into products (slug,name_ar,name_en,category_slug,price,compare_at,description,fabric,care,images,colors,sizes,stock,featured,sort)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10::jsonb,$11::jsonb,$12::jsonb,$13,$14,$15)
       on conflict (slug) do nothing`,
      [p.slug, p.name_ar, p.name_en, p.category_slug, p.price, p.compare_at ?? null, p.description, p.fabric, p.care,
       JSON.stringify(p.images), JSON.stringify(p.colors), JSON.stringify(p.sizes), p.stock, !!p.featured, p.sort]
    );
  }
}
