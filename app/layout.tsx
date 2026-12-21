import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import CartProvider from "@/components/CartProvider";

export const metadata: Metadata = {
  title: "حِباكة | HIBĀKA — نَسِيج مصري بقَصّة عصرية",
  description:
    "حِباكة: ملابس من قطن وكتّان مصري، جلابيات وكافتانات وقمصان بقَصّات عصرية. تصاميم صغيرة الإنتاج، صباغة طبيعية، وشغل يد من ورش مصرية.",
  keywords: ["حِباكة", "HIBĀKA", "ملابس مصرية", "جلابية", "كافتان", "قطن مصري", "كتان", "مصمم مصري"],
  openGraph: {
    title: "حِباكة | HIBĀKA",
    description: "نَسِيج مصري بقَصّة عصرية — جلابيات وكافتانات وقمصان من قطن وكتّان مصري.",
    images: ["/img/p-embroidered.jpg"],
    type: "website",
    locale: "ar_EG",
  },
};

export const viewport: Viewport = {
  themeColor: "#F4EEE3",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,600;1,6..96,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <CartProvider>
          <SmoothScroll />
          <Header />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
