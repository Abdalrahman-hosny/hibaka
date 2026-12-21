"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { DEFAULT_TRANSFORM, getProvider, type OverlayTransform } from "@/lib/tryon/engine";

export type TryOnProduct = {
  slug: string;
  name_ar: string;
  image: string;
  images: string[];
  colors: { name: string; hex: string }[];
};

const STAGE_W = 900;
const STAGE_H = 1200;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export default function TryOn({ products, initialSlug }: { products: TryOnProduct[]; initialSlug?: string }) {
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [slug, setSlug] = useState(initialSlug && products.some((p) => p.slug === initialSlug) ? initialSlug : products[0]?.slug);
  const [transform, setTransform] = useState<OverlayTransform>(DEFAULT_TRANSFORM);
  const [blend, setBlend] = useState<"normal" | "multiply">("normal");
  const [status, setStatus] = useState<string>("");
  const [dragging, setDragging] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const garmentRef = useRef<HTMLImageElement | null>(null);
  const pointers = useRef<Map<number, { x: number; y: number }>>(new Map());
  const pinch = useRef<{ distance: number; angle: number; scale: number; rotation: number } | null>(null);
  const provider = useMemo(() => getProvider(), []);

  const product = products.find((p) => p.slug === slug) ?? products[0];
  const garmentSrc = product?.image ?? "";

  useEffect(() => {
    return () => {
      if (photoUrl) URL.revokeObjectURL(photoUrl);
    };
  }, [photoUrl]);

  const onFile = useCallback((file: File | null | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setStatus("الملف لازم يكون صورة");
      return;
    }
    setStatus("");
    const url = URL.createObjectURL(file);
    setPhotoUrl((old) => {
      if (old) URL.revokeObjectURL(old);
      return url;
    });
    setTransform(DEFAULT_TRANSFORM);
  }, []);

  const update = useCallback((patch: Partial<OverlayTransform>) => {
    setTransform((t) => ({ ...t, ...patch }));
  }, []);

  // ---------- gestures ----------
  const pointerDown = (event: React.PointerEvent) => {
    (event.target as HTMLElement).setPointerCapture?.(event.pointerId);
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    setDragging(true);
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      pinch.current = {
        distance: Math.hypot(a.x - b.x, a.y - b.y),
        angle: Math.atan2(b.y - a.y, b.x - a.x),
        scale: transform.scale,
        rotation: transform.rotation,
      };
    }
  };

  const pointerMove = (event: React.PointerEvent) => {
    const previous = pointers.current.get(event.pointerId);
    if (!previous) return;
    const next = { x: event.clientX, y: event.clientY };
    pointers.current.set(event.pointerId, next);

    const stage = stageRef.current?.getBoundingClientRect();
    if (!stage) return;

    if (pointers.current.size === 1) {
      const dx = (next.x - previous.x) / stage.width;
      const dy = (next.y - previous.y) / stage.height;
      setTransform((t) => ({ ...t, cx: clamp(t.cx + dx, -0.2, 1.2), cy: clamp(t.cy + dy, -0.2, 1.2) }));
      return;
    }

    if (pointers.current.size === 2 && pinch.current) {
      const [a, b] = [...pointers.current.values()];
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      const angle = Math.atan2(b.y - a.y, b.x - a.x);
      const factor = distance / (pinch.current.distance || 1);
      const deltaDeg = ((angle - pinch.current.angle) * 180) / Math.PI;
      setTransform((t) => ({
        ...t,
        scale: clamp(pinch.current!.scale * factor, 0.12, 1.4),
        rotation: clamp(pinch.current!.rotation + deltaDeg, -180, 180),
      }));
    }
  };

  const pointerUp = (event: React.PointerEvent) => {
    pointers.current.delete(event.pointerId);
    if (pointers.current.size < 2) pinch.current = null;
    if (pointers.current.size === 0) setDragging(false);
  };

  const onWheel = (event: React.WheelEvent) => {
    if (!photoUrl) return;
    event.preventDefault();
    setTransform((t) => ({ ...t, scale: clamp(t.scale - event.deltaY * 0.0006, 0.12, 1.4) }));
  };

  // ---------- export ----------
  const render = useCallback(async () => {
    if (!photoUrl || !garmentSrc) return null;
    const [photo, garment] = await Promise.all([
      new Promise<HTMLImageElement>((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = photoUrl;
      }),
      new Promise<HTMLImageElement>((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = garmentSrc;
      }),
    ]);
    return provider.composite({ photo, garment, transform, width: STAGE_W, height: STAGE_H, blend });
  }, [photoUrl, garmentSrc, transform, blend, provider]);

  const download = async () => {
    setStatus("بنجهّز الصورة…");
    const canvas = await render();
    if (!canvas) return;
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `hibaka-${product?.slug ?? "tryon"}.png`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      setStatus("اتحمّلت الصورة");
      setTimeout(() => setStatus(""), 2500);
    }, "image/png");
  };

  const share = async () => {
    setStatus("بنجهّز الصورة…");
    const canvas = await render();
    if (!canvas) return;
    const blob: Blob | null = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
    if (!blob) return;
    const file = new File([blob], `hibaka-${product?.slug ?? "tryon"}.png`, { type: "image/png" });
    const nav = navigator as Navigator & { canShare?: (data: ShareData) => boolean };
    if (nav.share && nav.canShare?.({ files: [file] })) {
      try {
        await nav.share({ files: [file], title: "حِباكة", text: `${product?.name_ar} — حِباكة` });
        setStatus("");
        return;
      } catch {
        /* user cancelled */
      }
    }
    await download();
  };

  return (
    <div className="tryon">
      <div
        ref={stageRef}
        className={`tryon__stage ${photoUrl ? "has-photo" : ""} ${dragging ? "is-dragging" : ""}`}
        onWheel={onWheel}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          onFile(e.dataTransfer.files?.[0]);
        }}
      >
        {!photoUrl && (
          <label className="tryon__drop">
            <input
              type="file"
              accept="image/*"
              onChange={(e) => onFile(e.target.files?.[0])}
              style={{ display: "none" }}
            />
            <span className="tryon__dropicon" aria-hidden="true">
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                <path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5" />
                <path d="M4 16v2.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V16" />
              </svg>
            </span>
            <strong>ارفع صورتك</strong>
            <span>أو اسحبها وارميها هنا — الصورة بتفضل على جهازك ومش بتترفع على أي سيرفر</span>
            <span className="btn btn--ghost" style={{ marginTop: 12 }}>اختار صورة</span>
          </label>
        )}

        {photoUrl && (
          <>
            <img className="tryon__photo" src={photoUrl} alt="صورتك" />
            <img
              ref={garmentRef}
              className="tryon__garment"
              src={garmentSrc}
              alt={product?.name_ar ?? ""}
              style={{
                left: `${transform.cx * 100}%`,
                top: `${transform.cy * 100}%`,
                width: `${transform.scale * 100}%`,
                opacity: transform.opacity,
                mixBlendMode: blend,
                transform: `translate(-50%, -50%) rotate(${transform.rotation}deg) scaleX(${transform.flip ? -1 : 1})`,
                cursor: dragging ? "grabbing" : "grab",
              }}
              onPointerDown={pointerDown}
              onPointerMove={pointerMove}
              onPointerUp={pointerUp}
              onPointerCancel={pointerUp}
              draggable={false}
            />
          </>
        )}
      </div>

      <div className="tryon__panel">
        <div className="tryon__head">
          <span className="eyebrow">شوفها عليك</span>
          <h2>{product?.name_ar}</h2>
          <p className="tryon__hint">
            حرّك القطعة بإيدك، كبّرها بصباعين، ولفّها. كل حاجة بتحصل على جهازك — مفيش صور بتطلع من المتصفح.
          </p>
        </div>

        <div className="tryon__picker">
          {products.map((p) => (
            <button
              key={p.slug}
              className="tryon__thumb"
              data-active={p.slug === slug}
              onClick={() => setSlug(p.slug)}
              aria-label={p.name_ar}
            >
              <img src={p.image} alt="" />
            </button>
          ))}
        </div>

        <div className="tryon__controls">
          <label className="tryon__control">
            <span>الحجم</span>
            <input
              type="range"
              min="0.12"
              max="1.4"
              step="0.01"
              value={transform.scale}
              onChange={(e) => update({ scale: Number(e.target.value) })}
            />
          </label>
          <label className="tryon__control">
            <span>اللف</span>
            <input
              type="range"
              min="-45"
              max="45"
              step="1"
              value={transform.rotation}
              onChange={(e) => update({ rotation: Number(e.target.value) })}
            />
          </label>
          <label className="tryon__control">
            <span>الشفافية</span>
            <input
              type="range"
              min="0.4"
              max="1"
              step="0.01"
              value={transform.opacity}
              onChange={(e) => update({ opacity: Number(e.target.value) })}
            />
          </label>
        </div>

        <div className="tryon__buttons">
          <button className="mini-btn" onClick={() => setTransform(DEFAULT_TRANSFORM)}>رجّع مكانها</button>
          <button className="mini-btn" onClick={() => update({ flip: !transform.flip })}>اقلبها</button>
          <button className="mini-btn" data-active={blend === "multiply"} onClick={() => setBlend(blend === "multiply" ? "normal" : "multiply")}>
            امزجها مع الصورة
          </button>
          <label className="mini-btn" style={{ cursor: "pointer" }}>
            غيّر الصورة
            <input type="file" accept="image/*" onChange={(e) => onFile(e.target.files?.[0])} style={{ display: "none" }} />
          </label>
        </div>

        <div className="tryon__actions">
          <button className="btn" onClick={share} disabled={!photoUrl}>شارك النتيجة</button>
          <button className="btn btn--ghost" onClick={download} disabled={!photoUrl}>نزّل الصورة</button>
        </div>
        {status && <p className="tryon__status">{status}</p>}
        <p className="tryon__note">
          المعاينة تقريبية — بتوريك القطعة على صورتك بسرعة، مش مقاس مظبوط على الجسم. لو عايز تعرف المقاس، شوف دليل المقاسات.
        </p>
      </div>
    </div>
  );
}
