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
              براند ملابس مصري — قطع أساسية بقَصّات واسعة وقماش تقيل، بتتصمم في مصر وتتخيط في ورش صغيرة.
            </p>
          </div>

          <div>
            <h4>المتجر</h4>
            <ul>
              <li><Link href="/shop">كل القطع</Link></li>
              <li><Link href="/shop?category=hoodies">هوديز</Link></li>
              <li><Link href="/shop?category=tees">تيشيرتات</Link></li>
              <li><Link href="/shop?category=pants">بناطيل</Link></li>
              <li><Link href="/shop?category=jackets">جاكيتات</Link></li>
            </ul>
          </div>

          <div>
            <h4>البراند</h4>
            <ul>
              <li><Link href="/story">الحكاية</Link></li>
              <li><Link href="/story#fabric">القماش</Link></li>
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
          <span>© 2026 HIBĀKA — حِباكة. All rights reserved.</span>
          <span>Designed in Egypt · Cairo</span>
        </div>
      </div>
    </footer>
  );
}
