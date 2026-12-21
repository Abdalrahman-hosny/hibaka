import { query } from "./db";

type Seed = {
  slug: string; name_ar: string; name_en: string; category_slug: string;
  price: number; compare_at?: number; description: string; fabric: string; care: string;
  images: string[]; colors: { name: string; hex: string }[]; sizes: string[];
  stock: number; featured?: boolean; sort: number;
};

const CATEGORIES = [
  { slug: "shirts", name_ar: "قمصان", sort: 1 },
  { slug: "galabiya", name_ar: "جلابيات", sort: 2 },
  { slug: "caftan", name_ar: "كافتانات", sort: 3 },
  { slug: "essentials", name_ar: "أساسيات", sort: 4 },
];

const PRODUCTS: Seed[] = [
  {
    slug: "kattan-shirt", name_ar: "قميص كتّان مغسول", name_en: "Washed Linen Shirt",
    category_slug: "shirts", price: 125000, compare_at: 145000,
    description: "كتّان مصري مغسول مرتين، قَطْعة واسعة شوية على الجسم وقَصّة مستقيمة. بيبدأ ناعم من أول لبسة وبيزيد نعومة كل غسلة.",
    fabric: "كتّان ١٠٠٪ — ١٨٠ جرام للمتر", care: "غسيل بارد على ٣٠، تنشيف في الهوا، مكواة دافية",
    images: ["/img/p-cream-shirt.jpg", "/img/p-ivory-thobe.jpg"],
    colors: [{ name: "كريمي", hex: "#EFE6D6" }, { name: "رملي", hex: "#D6C3A5" }, { name: "حِبري", hex: "#20242C" }],
    sizes: ["S", "M", "L", "XL", "XXL"], stock: 24, featured: true, sort: 1,
  },
  {
    slug: "nile-galabiya", name_ar: "جلابية النيلة", name_en: "Indigo Galabiya",
    category_slug: "galabiya", price: 185000,
    description: "جلابية بصَبْغة النيلة الطبيعية، مفصّلة على القَصّة الصعيدي الأصيلة بس بكم ضيق وأزرار مخفية. اللون بيخفّ مع الوقت وبيروح لدرجة أفتح، وده جزء من الجمال.",
    fabric: "قطن مصري طويل التيلة — صباغة نيلة طبيعية", care: "اغسلها لوحدها أول مرتين، ماء بارد، بعيد عن الشمس المباشرة",
    images: ["/img/p-nile-robe.jpg", "/img/p-sky-caftan.jpg"],
    colors: [{ name: "نيلي", hex: "#1B2E52" }, { name: "نيلي فاتح", hex: "#3A5B8C" }],
    sizes: ["S", "M", "L", "XL"], stock: 16, featured: true, sort: 2,
  },
  {
    slug: "white-tee", name_ar: "قميص أبيض أساسي", name_en: "Essential White Shirt",
    category_slug: "shirts", price: 89000,
    description: "قميص بوبلين قطن ثقيل شوية، مقطوع بحيث يقف لوحده من غير نشا. الياقة ناعمة والكُمّاية مضبوطة — يلبس في الشغل وفي السهرة.",
    fabric: "قطن بوبلين ١٢٠ خيط", care: "غسيل على ٤٠، مكواة متوسطة",
    images: ["/img/p-white-shirt.jpg", "/img/p-cream-shirt.jpg"],
    colors: [{ name: "أبيض", hex: "#FBF7EF" }, { name: "عاجي", hex: "#EFE6D6" }],
    sizes: ["S", "M", "L", "XL", "XXL"], stock: 30, sort: 3,
  },
  {
    slug: "stitched-tee", name_ar: "تيشيرت بتطريز يد", name_en: "Hand-Stitched Tee",
    category_slug: "essentials", price: 65000,
    description: "تيشيرت قطن مصري ٢٤٠ جرام، عليه تطريز يد صغير على الصدر بخيط النيلة. كل قطعة تطريزها بيطلع مختلف شوية عن التانية.",
    fabric: "قطن مصري ١٠٠٪ — ٢٤٠ جرام", care: "اغسله مقلوب، ماء بارد",
    images: ["/img/p-tee.jpg", "/img/p-white-shirt.jpg"],
    colors: [{ name: "أبيض", hex: "#FBF7EF" }, { name: "أسود", hex: "#15171B" }],
    sizes: ["S", "M", "L", "XL"], stock: 40, featured: true, sort: 4,
  },
  {
    slug: "clay-caftan", name_ar: "كافتان طيني", name_en: "Clay Caftan",
    category_slug: "caftan", price: 165000,
    description: "كافتان واسع بحركة قماش مظبوطة، لونه طيني دافي بيتغيّر مع النور. الأكمام عريضة والطول تحت الركبة بشوية.",
    fabric: "فيسكوز مخلوط بالكتان", care: "غسيل لطيف على ٣٠، تنشيف مسطح",
    images: ["/img/p-clay-caftan.jpg", "/img/p-plum-robe.jpg"],
    colors: [{ name: "طيني", hex: "#B4552D" }, { name: "موف", hex: "#7C4A63" }],
    sizes: ["S", "M", "L", "XL"], stock: 14, featured: true, sort: 5,
  },
  {
    slug: "sky-caftan", name_ar: "كافتان سماوي", name_en: "Sky Caftan",
    category_slug: "caftan", price: 145000,
    description: "كافتان خفيف بلون سماوي باهت، بيتلبس على البحر وفي البيت. القماش شيفون مطفي مش لامع.",
    fabric: "شيفون قطن مطفي", care: "غسيل يد بارد، كي على حرارة منخفضة",
    images: ["/img/p-sky-caftan.jpg", "/img/p-nile-robe.jpg"],
    colors: [{ name: "سماوي", hex: "#8FB2C9" }, { name: "لبني", hex: "#2E4C8A" }],
    sizes: ["S", "M", "L"], stock: 18, sort: 6,
  },
  {
    slug: "embroidered-galabiya", name_ar: "جلابية مطرّزة", name_en: "Embroidered Galabiya",
    category_slug: "galabiya", price: 230000,
    description: "تطريز يدوي بخيوط الحرير على القطن، شغل ورشة صغيرة في أخميم. القطعة بتاخد حوالي ٣ أيام شغل، وكل واحدة منها بتبقى لوحدها.",
    fabric: "قطن مصري + تطريز حرير يدوي", care: "غسيل يد بارد جدًا، تنشيف في الظل",
    images: ["/img/p-embroidered.jpg", "/img/p-abaya.jpg"],
    colors: [{ name: "أبيض مطرّز", hex: "#F3EDE1" }, { name: "أسود مطرّز", hex: "#1A1A1D" }],
    sizes: ["S", "M", "L", "XL"], stock: 8, featured: true, sort: 7,
  },
  {
    slug: "modern-bisht", name_ar: "بشت معاصر", name_en: "Modern Bisht",
    category_slug: "caftan", price: 195000,
    description: "بشت بقَصّة مستقيمة وأكتاف مظبوطة، من غير أي زخرفة — كل التركيز على القماش والحركة. بيتلبس فوق الجلابية أو على قميص عادي.",
    fabric: "كريب مطفي ثقيل", care: "غسيل جاف مفضّل",
    images: ["/img/p-abaya.jpg", "/img/p-black-kaftan.jpg"],
    colors: [{ name: "رمادي", hex: "#8A8B86" }, { name: "أسود", hex: "#15171B" }],
    sizes: ["S", "M", "L", "XL"], stock: 12, sort: 8,
  },
  {
    slug: "black-caftan", name_ar: "كافتان أسود", name_en: "Black Caftan",
    category_slug: "caftan", price: 170000,
    description: "أسود مطفي بقَصّة واسعة، بيتلبس في المناسبات وفي أيام عادية على بنطلون. القماش تقيل شوية فبيقع مظبوط.",
    fabric: "كريب أسود مطفي", care: "غسيل على ٣٠ مقلوب، كي من الداخل",
    images: ["/img/p-black-kaftan.jpg", "/img/p-abaya.jpg"],
    colors: [{ name: "أسود", hex: "#15171B" }, { name: "حِبري", hex: "#20242C" }],
    sizes: ["M", "L", "XL", "XXL"], stock: 20, sort: 9,
  },
  {
    slug: "saidi-galabiya", name_ar: "جلابية صعيدي", name_en: "Saidi Galabiya",
    category_slug: "galabiya", price: 115000,
    description: "الجلابية اللي بيلبسها الرجالة في الصعيد من زمان: واسعة، بأكمام قصيرة، وقماش قطني سميك بيمسك نفسه. مريحة في الحر جدًا.",
    fabric: "قطن مصري سميك", care: "غسيل على ٤٠",
    images: ["/img/p-sand-galabiya.jpg", "/img/p-cream-shirt.jpg"],
    colors: [{ name: "رملي", hex: "#D6C3A5" }, { name: "عاجي", hex: "#EFE6D6" }, { name: "أبيض", hex: "#FBF7EF" }],
    sizes: ["M", "L", "XL", "XXL"], stock: 22, sort: 10,
  },
  {
    slug: "ivory-shirt", name_ar: "قميص عاجي", name_en: "Ivory Shirt",
    category_slug: "shirts", price: 105000,
    description: "قميص عاجي بقَصّة كلاسيك، ياقة إيطالية وظهر ناعم. لونه دافي مش أبيض ناصع، فبيلبس بسهولة أكتر.",
    fabric: "قطن مصري ١٠٠٪", care: "غسيل على ٣٠، كي متوسط",
    images: ["/img/p-ivory-thobe.jpg", "/img/p-white-shirt.jpg"],
    colors: [{ name: "عاجي", hex: "#EFE6D6" }, { name: "أبيض", hex: "#FBF7EF" }],
    sizes: ["S", "M", "L", "XL"], stock: 26, sort: 11,
  },
  {
    slug: "plum-robe", name_ar: "روب برقوقي", name_en: "Plum Robe",
    category_slug: "galabiya", price: 135000,
    description: "لون برقوقي غامق على قماش ناعم، بيتلبس روب فوق أي حاجة. حزام من نفس القماش وفتحة رقبة واسعة.",
    fabric: "فيسكوز ناعم", care: "غسيل لطيف بارد",
    images: ["/img/p-plum-robe.jpg", "/img/p-clay-caftan.jpg"],
    colors: [{ name: "برقوقي", hex: "#7C4A63" }, { name: "طيني", hex: "#B4552D" }],
    sizes: ["S", "M", "L", "XL"], stock: 15, sort: 12,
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
