import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__cols">
          <div>
            <div className="brand" style={{ marginBottom: 16 }}>
              <Logo />
              <span>
                <span className="brand__name">حِباكة</span>
                <span className="brand__latin">HIBĀKA</span>
              </span>
            </div>
            <p style={{ fontSize: 13.5, maxWidth: "32ch" }}>
              ملابس مصرية بقَصّات عصرية، من قطن وكتّان بيتزرع في مصر وبيتنسج ويتخاط في ورش صغيرة.
            </p>
          </div>

          <div>
            <h4>المتجر</h4>
            <ul>
              <li><Link href="/shop">كل القطع</Link></li>
              <li><Link href="/shop?category=galabiya">جلابيات</Link></li>
              <li><Link href="/shop?category=caftan">كافتانات</Link></li>
              <li><Link href="/shop?category=shirts">قمصان</Link></li>
              <li><Link href="/shop?category=essentials">أساسيات</Link></li>
            </ul>
          </div>

          <div>
            <h4>البراند</h4>
            <ul>
              <li><Link href="/story">الحكاية</Link></li>
              <li><Link href="/story#fabric">الأقمشة والعناية</Link></li>
              <li><Link href="/story#size">دليل المقاسات</Link></li>
              <li><Link href="/story#shipping">الشحن والاستبدال</Link></li>
            </ul>
          </div>

          <div>
            <h4>خليك في النور</h4>
            <p style={{ fontSize: 13.5 }}>تشكيلات جديدة وقطع محدودة، مرة كل شهر. مفيش زحمة رسايل.</p>
            <form className="newsletter" action="/story#newsletter">
              <input type="email" placeholder="بريدك الإلكتروني" aria-label="البريد الإلكتروني" />
              <button type="submit">سجّل</button>
            </form>
          </div>
        </div>

        <div className="wordmark" aria-hidden="true">حِباكة</div>

        <div className="footer__base">
          <span>© ٢٠٢٦ حِباكة — HIBĀKA. كل الحقوق محفوظة.</span>
          <span>مخيط في مصر · القاهرة والمحلة وأخميم</span>
        </div>
      </div>
    </footer>
  );
}
