"use client";

import { useState } from "react";

export default function Gallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);
  return (
    <div className="pdp__gallery">
      <div className="pdp__main">
        <img src={images[active] ?? images[0]} alt={name} />
      </div>
      {images.length > 1 && (
        <div className="pdp__thumbs">
          {images.map((src, i) => (
            <button key={src + i} data-active={i === active} onClick={() => setActive(i)} aria-label={`صورة ${i + 1}`}>
              <img src={src} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
