import Link from "next/link";

export const metadata = {
  title: "الحكاية | حِباكة",
  description: "حِباكة: براند ملابس مصري — قطع أساسية بقَصّات واسعة وقماش تقيل، مصمّمة في مصر ومخيطة في ورش صغيرة.",
};

const SIZES = [
  { size: "S", chest: "104", length: "68", sleeve: "60" },
  { size: "M", chest: "110", length: "70", sleeve: "62" },
  { size: "L", chest: "116", length: "72", sleeve: "64" },
  { size: "XL", chest: "122", length: "74", sleeve: "66" },
  { size: "XXL", chest: "128", length: "76", sleeve: "68" },
];

export default function StoryPage() {
  return (
    <div className="wrap">
      <div className="page-head">
        <span className="eyebrow">About — HIBĀKA</span>
        <h1>ملابس، وبس.</h1>
        <p>
          حِباكة براند ملابس مصري بدأ سنة ٢٠٢٦. بنعمل قطع أساسية بجودة تقيل وبسعر عادل — هوديز، تيشيرتات، بناطيل وجاكيتات تتلبس كل
          يوم، مش مرة في السنة.
        </p>
      </div>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="split">
          <div className="split__media">
            <img src="/img/e-night.jpg" alt="هودي حِباكة" />
          </div>
          <div className="split__copy">
            <span className="eyebrow">Why</span>
            <h2>الملابس الحلوة في مصر بتبقى غالية، والرخيصة بتخرب بسرعة.</h2>
            <p>
              بين الاتنين فيه مساحة كبيرة: قطعة بقماش محترم، قَصّة مظبوطة، وسعر يقدر الواحد يدفعه من غير ما يحسب شهر. ده اللي بنعمله.
            </p>
            <p>
              بنشتغل على الموديل الواحد أسابيع: بنجرب القماش، بنغسله كذا مرة، وبنشوف شكله بعد شهر. لو مش عاجبنا، مش بننزله.
            </p>
          </div>
        </div>
      </section>

      <section className="section" id="fabric" style={{ paddingTop: 0 }}>
        <div className="split split--flip">
          <div className="split__media">
            <img src="/img/e-cream.jpg" alt="تفاصيل القماش" />
          </div>
          <div className="split__copy">
            <span className="eyebrow">Fabric</span>
            <h2>قماش تقيل، قَصّة واسعة، وألوان بتعيش.</h2>
            <p>
              التيشيرتات ٢٤٠ جرام والهوديز لحد ٤٥٠ جرام — أتقل من اللي بتلاقيه في المحلات العادية. القَصّات واسعة بس مش مبالغ فيها،
              والألوان أساسية عشان تلبسها مع أي حاجة.
            </p>
            <p>
              الطباعات سيلك سكرين على قطن، والبناطيل تويل وريبستوب. كل حاجة بتتحمل الغسيل المتكرر من غير ما تبهت أو تفقد شكلها.
            </p>
          </div>
        </div>
      </section>

      <section className="section" id="size" style={{ paddingTop: 0 }}>
        <div className="grid-head">
          <h2>دليل المقاسات</h2>
          <span className="eyebrow">cm</span>
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>المقاس</th>
              <th>الصدر</th>
              <th>الطول</th>
              <th>طول الكُم</th>
            </tr>
          </thead>
          <tbody>
            {SIZES.map((row) => (
              <tr key={row.size}>
                <td><b>{row.size}</b></td>
                <td>{row.chest}</td>
                <td>{row.length}</td>
                <td>{row.sleeve}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p style={{ fontSize: 13, marginTop: 12 }}>
          القَصّات أوفرسايز. لو بتحب حاجة أقرب للجسم، خد مقاس أقل. لو بين مقاسين، خد الأكبر.
        </p>
      </section>

      <section className="section" id="shipping" style={{ paddingTop: 0 }}>
        <div className="split">
          <div className="split__copy">
            <span className="eyebrow">Shipping</span>
            <h2>الشحن والاستبدال.</h2>
            <p>
              الشحن ٧٠ ج.م لكل محافظات مصر، ومجاني فوق ٢٠٠٠ ج.م. القاهرة والجيزة من ٢٤ لـ ٤٨ ساعة، وباقي المحافظات من ٢ لـ ٥ أيام.
            </p>
            <p>
              الدفع عند الاستلام. الاستبدال خلال ١٤ يوم بشرط إن القطعة ما اتلبستش واللزقة موجودة. لو فيها عيب من عندنا، بنتحمل الشحن.
            </p>
            <div style={{ marginTop: 22 }}>
              <Link href="/shop" className="btn">شوف الدروب</Link>
            </div>
          </div>
          <div className="split__media">
            <img src="/img/e-street.jpg" alt="لوك من حِباكة" />
          </div>
        </div>
      </section>
    </div>
  );
}
