"use client";

import { useState } from "react";
import { useCart } from "./CartProvider";
import type { Product } from "@/lib/catalog";

export default function BuyBox({ product }: { product: Product }) {
  const { add, busy } = useCart();
  const [colorIndex, setColorIndex] = useState(0);
  const [size, setSize] = useState<string>(product.sizes[0] ?? "M");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const color = product.colors[colorIndex]?.name ?? "";

  const onAdd = async () => {
    await add(product.id, size, color, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div style={{ display: "grid", gap: 18 }}>
      <div className="opt">
        <span className="opt__label">اللون — {color}</span>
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

      <div className="opt">
        <span className="opt__label">المقاس</span>
        <div className="sizes">
          {product.sizes.map((s) => (
            <button key={s} className="size" data-active={s === size} onClick={() => setSize(s)}>
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="opt">
        <span className="opt__label">الكمية</span>
        <div className="qty" style={{ width: "fit-content" }}>
          <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="أقل">
            −
          </button>
          <span>{qty}</span>
          <button onClick={() => setQty((q) => Math.min(9, q + 1))} aria-label="أكتر">
            +
          </button>
        </div>
      </div>

      <button className="btn btn--block" onClick={onAdd} disabled={busy || product.stock <= 0}>
        {product.stock <= 0 ? "خلص من المخزن" : added ? "اتضافت للحقيبة ✓" : "أضف للحقيبة"}
      </button>
      <p style={{ fontSize: 12.5 }}>
        الشحن بيتحسب في صفحة الدفع · الدفع عند الاستلام متاح لكل المحافظات · استبدال خلال ١٤ يوم.
      </p>
    </div>
  );
}
