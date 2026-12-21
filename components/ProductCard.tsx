"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "./CartProvider";

export type CardProduct = {
  id: number;
  slug: string;
  name_ar: string;
  price: number;
  compare_at: number | null;
  images: string[];
  sizes: string[];
  colors: { name: string; hex: string }[];
  stock: number;
};

function egp(value: number) {
  return `${(value / 100).toLocaleString("en-US")} ج.م`;
}

export default function ProductCard({ product, index = 0 }: { product: CardProduct; index?: number }) {
  const { add, busy } = useCart();
  const [added, setAdded] = useState(false);
  const soldOut = product.stock <= 0;

  const quickAdd = async (event: React.MouseEvent) => {
    event.preventDefault();
    if (soldOut) return;
    await add(product.id, product.sizes[Math.floor(product.sizes.length / 2)] ?? "M", product.colors[0]?.name ?? "");
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <div className="card" data-reveal data-delay={String(index % 4)}>
      <Link href={`/product/${product.slug}`} aria-label={product.name_ar}>
        <div className="card__media">
          {product.compare_at && product.compare_at > product.price && <span className="card__tag">عليه خصم</span>}
          <img className="main" src={product.images[0]} alt={product.name_ar} loading="lazy" />
          {product.images[1] && <img className="alt" src={product.images[1]} alt="" loading="lazy" />}
        </div>
      </Link>
      <button className="card__quick" onClick={quickAdd} disabled={busy || soldOut}>
        {soldOut ? "خلص من المخزن" : added ? "اتضافت للحقيبة ✓" : "أضف للحقيبة"}
      </button>
      <div className="card__meta">
        <Link href={`/product/${product.slug}`} className="card__name">
          {product.name_ar}
        </Link>
        <span className="card__price">{egp(product.price)}</span>
      </div>
    </div>
  );
}
