/**
 * Try-on engine.
 *
 * Today the only provider is `local`: the customer's photo never leaves the
 * browser — the garment is composited as a transformable overlay and the
 * result is exported on a canvas.
 *
 * A generative try-on (or any hosted model) can be added later by implementing
 * `TryOnProvider` and registering it in `PROVIDERS`. The studio UI only talks to
 * this interface, so swapping the provider needs no page rebuild.
 */

export type OverlayTransform = {
  /** centre X as a fraction of the stage width (0–1) */
  cx: number;
  /** centre Y as a fraction of the stage height (0–1) */
  cy: number;
  /** garment width as a fraction of the stage width */
  scale: number;
  /** degrees */
  rotation: number;
  /** 0–1 */
  opacity: number;
  /** horizontal flip */
  flip: boolean;
};

export const DEFAULT_TRANSFORM: OverlayTransform = {
  cx: 0.5,
  cy: 0.52,
  scale: 0.52,
  rotation: 0,
  opacity: 0.92,
  flip: false,
};

export type CompositeInput = {
  photo: HTMLImageElement;
  garment: HTMLImageElement;
  transform: OverlayTransform;
  width: number;
  height: number;
  blend: "normal" | "multiply";
};

export type TryOnProvider = {
  id: string;
  label: string;
  /** true when the photo leaves the device (requires consent copy in the UI) */
  remote: boolean;
  composite: (input: CompositeInput) => HTMLCanvasElement;
};

function drawCover(ctx: CanvasRenderingContext2D, image: HTMLImageElement, w: number, h: number) {
  const scale = Math.max(w / image.width, h / image.height);
  const dw = image.width * scale;
  const dh = image.height * scale;
  ctx.drawImage(image, (w - dw) / 2, (h - dh) / 2, dw, dh);
}

export const localOverlayProvider: TryOnProvider = {
  id: "local",
  label: "معاينة محلية",
  remote: false,
  composite({ photo, garment, transform, width, height, blend }) {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return canvas;

    ctx.fillStyle = "#f4eee3";
    ctx.fillRect(0, 0, width, height);
    drawCover(ctx, photo, width, height);

    const gw = transform.scale * width;
    const gh = garment.height ? gw * (garment.height / garment.width) : gw;

    ctx.save();
    ctx.globalAlpha = transform.opacity;
    ctx.globalCompositeOperation = blend === "multiply" ? "multiply" : "source-over";
    ctx.translate(transform.cx * width, transform.cy * height);
    ctx.rotate((transform.rotation * Math.PI) / 180);
    ctx.scale(transform.flip ? -1 : 1, 1);
    ctx.drawImage(garment, -gw / 2, -gh / 2, gw, gh);
    ctx.restore();

    return canvas;
  },
};

export const PROVIDERS: Record<string, TryOnProvider> = {
  local: localOverlayProvider,
};

export function getProvider(id = process.env.NEXT_PUBLIC_TRYON_PROVIDER ?? "local"): TryOnProvider {
  return PROVIDERS[id] ?? localOverlayProvider;
}
