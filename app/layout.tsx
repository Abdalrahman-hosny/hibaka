import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import CartProvider from "@/components/CartProvider";

export const metadata: Metadata = {
  title: "حِباكة | HIBĀKA — ملابس كل يوم",
  description:
    "حِباكة: براند ملابس مصري. هوديز وتيشيرتات وبناطيل وجاكيتات بقَصّات واسعة وقماش تقيل، مصمّمة في مصر.",
  keywords: ["حِباكة", "HIBĀKA", "ملابس مصرية", "هودي", "تيشيرت", "بنطلون واسع", "ستريت وير", "براند مصري"],
  openGraph: {
    title: "حِباكة | HIBĀKA",
    description: "ملابس كل يوم — هوديز وتيشيرتات وبناطيل بقَصّات واسعة وقماش تقيل.",
    images: ["/img/hero.jpg"],
    type: "website",
    locale: "ar_EG",
  },
};

export const viewport: Viewport = {
  themeColor: "#f1f0ea",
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
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;600;700;800;900&family=Space+Grotesk:wght@400;500;700&display=swap"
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
