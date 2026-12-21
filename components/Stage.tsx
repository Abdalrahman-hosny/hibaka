"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "./CartProvider";
import type { Product } from "@/lib/catalog";

function egp(value: number) {
  return `${(value / 100).toLocaleString("en-US")} ج.م`;
}

export default function Stage({ product }: { product: Product }) {
  const { add, busy } = useCart();
  const [colorIndex, setColorIndex] = useState(0);
  const [size, setSize] = useState(product.sizes[Math.floor(product.sizes.length / 2)] ?? "M");
  const [added, setAdded] = useState(false);

  const color = product.colors[colorIndex] ?? { name: "", hex: "#000" };
  const activeImage = product.images[Math.min(colorIndex, product.images.length - 1)] ?? product.images[0];

  const onAdd = async () => {
    await add(product.id, size, color.name);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="stage">
      <div className="stage__media" data-reveal>
        <span className="stage__label">تشكيلة الشتاء</span>
        {product.images.map((src, i) => (
          <img
            key={src + i}
            src={src}
            alt={product.name_ar}
            className={src === activeImage ? "" : "is-hidden"}
            loading={i === 0 ? "eager" : "lazy"}
          />
        ))}
      </div>

      <div className="stage__panel">
        <span className="eyebrow">القطعة المميزة</span>
        <h2 data-reveal>{product.name_ar}</h2>
        <div className="stage__price" data-reveal data-delay="1">
          {egp(product.price)}
        </div>
        <p className="stage__desc" data-reveal data-delay="1">
          {product.description}
        </p>

        <div className="opt" data-reveal data-delay="2">
          <span className="opt__label">اللون — {color.name}</span>
          <div className="swatches">
            {product.colors.map((c, i) => (
              <button
                key={c.name}
                className="swatch"
                style={{ background: c.hex }}
                data-active={i === colorIndex}
                onClick={() => setColorIndex(i)}
                aria-label={c.name}
              />
            ))}
          </div>
        </div>

        <div className="opt" data-reveal data-delay="2">
          <span className="opt__label">المقاس</span>
          <div className="sizes">
            {product.sizes.map((s) => (
              <button key={s} className="size" data-active={s === size} onClick={() => setSize(s)}>
                {s}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }} data-reveal data-delay="3">
          <button className="btn" onClick={onAdd} disabled={busy || product.stock <= 0}>
            {added ? "اتضافت للحقيبة ✓" : "أضف للحقيبة"}
          </button>
          <Link href={`/product/${product.slug}`} className="btn btn--ghost">
            تفاصيل القطعة
          </Link>
        </div>
      </div>
    </div>
  );
}
