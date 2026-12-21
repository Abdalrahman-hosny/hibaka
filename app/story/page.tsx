import Link from "next/link";

export const metadata = {
  title: "الحكاية | حِباكة",
  description: "حِباكة: قطن وكتّان مصري، ورش صغيرة في المحلة وأخميم والقاهرة، صباغة طبيعية، وقَصّات بتتلبس كل يوم.",
};

const SIZES = [
  { size: "S", chest: "٩٦", waist: "٨٢", length: "٦٨" },
  { size: "M", chest: "١٠٢", waist: "٨٨", length: "٧٠" },
  { size: "L", chest: "١٠٨", waist: "٩٤", length: "٧٢" },
  { size: "XL", chest: "١١٤", waist: "١٠٠", length: "٧٤" },
  { size: "XXL", chest: "١٢٠", waist: "١٠٦", length: "٧٦" },
];

export default function StoryPage() {
  return (
    <div className="wrap">
      <div className="page-head">
        <span className="eyebrow">الحكاية</span>
        <h1>من الخيط للقطعة</h1>
        <p>
          حِباكة مش ماركة كبيرة. هي شغل بين مصممين وورش صغيرة في مصر، الهدف منه إن القطن والكتّان المصري يرجعوا ملابس بنلبسها هنا.
        </p>
      </div>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="split">
          <div className="split__media">
            <img src="/img/e-karnak-black.jpg" alt="جلابية في الكرنك" />
          </div>
          <div className="split__copy">
            <h2>ليه اسم «حِباكة»؟</h2>
            <p>
              الحِباكة هي فعل النسج نفسه — الطريقة اللي بيتشابك بيها الخيط مع الخيط، واللي منها بتطلع القطعة. اخترنا الاسم لأنه بيوصف
              الشغل مش المنتج: حد بيشتغل بإيده، وبيحاول يعمل حاجة تفضل معاك سنين.
            </p>
            <p>
              كل تشكيلة عندنا بتبدأ من القماش. بنسأل الورشة: القماش ده جاي منين، بيتصبغ إزاي، وبعد ٣٠ غسلة هيبقى شكله إيه؟ لو الإجابة
              مش مقنعة، بنسيبه.
            </p>
          </div>
        </div>
      </section>

      <section className="section" id="fabric" style={{ paddingTop: 0 }}>
        <div className="split split--flip">
          <div className="split__media">
            <img src="/img/t-pattern.jpg" alt="نقشة قماش" />
          </div>
          <div className="split__copy">
            <span className="eyebrow">الأقمشة</span>
            <h2>قطن مصري، كتّان مغسول، وصباغة طبيعية.</h2>
            <p>
              القطن المصري طويل التيلة معروف عالميًا بنعومته ومتانته. بنستخدمه في القمصان والجلابيات، وبنستخدم الكتّان المغسول في القطع
              الصيفية لأنه بيبرد الجسم وبيتحسن مع الغسيل.
            </p>
            <p>
              الصباغة بالنيلة والشاي وقشور الرمان بتدي ألوان أهدى من الصباغة الكيميائية، وبتخف مع الوقت بشكل طبيعي — عشان كده كل قطعة
              بتبقى مختلفة شوية عن التانية.
            </p>
          </div>
        </div>
      </section>

      <section className="section" id="size" style={{ paddingTop: 0 }}>
        <div className="grid-head">
          <h2>دليل المقاسات</h2>
          <span className="eyebrow">بالسنتيمتر</span>
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>المقاس</th>
              <th>الصدر</th>
              <th>الوسط</th>
              <th>الطول</th>
            </tr>
          </thead>
          <tbody>
            {SIZES.map((row) => (
              <tr key={row.size}>
                <td><b>{row.size}</b></td>
                <td>{row.chest}</td>
                <td>{row.waist}</td>
                <td>{row.length}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p style={{ fontSize: 13, marginTop: 14 }}>
          القَصّات عندنا مريحة. لو بين مقاسين، خد الأكبر. ولو محتاج مساعدة، كلّمنا وهنساعدك تختار.
        </p>
      </section>

      <section className="section" id="shipping" style={{ paddingTop: 0 }}>
        <div className="split">
          <div className="split__copy">
            <span className="eyebrow">الشحن والاستبدال</span>
            <h2>من غير مفاجآت.</h2>
            <p>
              الشحن ٧٠ ج.م لكل محافظات مصر، ومجاني لأي طلب فوق ٢٠٠٠ ج.م. التوصيل من ٢ لـ ٥ أيام عمل، وبيتأكد معاك بالتليفون قبل
              التسليم.
            </p>
            <p>
              الاستبدال متاح خلال ١٤ يوم بشرط إن القطعة ما اتلبستش واللزقة موجودة. لو القطعة فيها عيب من عندنا، بنتحمل الشحن كله.
            </p>
            <div style={{ marginTop: 26 }}>
              <Link href="/shop" className="btn">اتفرج على التشكيلة</Link>
            </div>
          </div>
          <div className="split__media">
            <img src="/img/e-rail.jpg" alt="ورشة" />
          </div>
        </div>
      </section>
    </div>
  );
}
