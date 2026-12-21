"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { useCart } from "./CartProvider";

export default function Header() {
  const { count, openCart } = useCart();
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="announce">
        <div className="announce__track" aria-hidden="true">
          <span>توصيل لكل محافظات مصر</span>
          <span>استبدال خلال ١٤ يوم</span>
          <span>شحن مجاني فوق ٢٠٠٠ ج.م</span>
          <span>قطن وكتّان مصري</span>
          <span>توصيل لكل محافظات مصر</span>
          <span>استبدال خلال ١٤ يوم</span>
          <span>شحن مجاني فوق ٢٠٠٠ ج.م</span>
          <span>قطن وكتّان مصري</span>
        </div>
      </div>

      <header className={`header ${stuck ? "is-stuck" : ""}`}>
        <div className="wrap header__inner">
          <Link href="/" className="brand" aria-label="حِباكة — الصفحة الرئيسية">
            <Logo />
            <span>
              <span className="brand__name">حِباكة</span>
              <span className="brand__latin">HIBĀKA</span>
            </span>
          </Link>

          <nav className="nav" aria-label="التنقل">
            <Link href="/shop">المتجر</Link>
            <Link href="/shop?category=galabiya">جلابيات</Link>
            <Link href="/shop?category=caftan">كافتانات</Link>
            <Link href="/shop?category=shirts">قمصان</Link>
            <Link href="/story">الحكاية</Link>
          </nav>

          <div className="header__actions">
            <Link href="/shop" className="icon-btn" aria-label="بحث">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.6-3.6" />
              </svg>
            </Link>
            <button className="icon-btn" onClick={openCart} aria-label="افتح الحقيبة">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M6 8h12l-1 12H7L6 8Z" />
                <path d="M9 8V6a3 3 0 0 1 6 0v2" />
              </svg>
              <span className="bag-count">{count}</span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
