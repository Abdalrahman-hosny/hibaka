export function formatPrice(piastres: number): string {
  const pounds = piastres / 100;
  const hasFraction = Math.round(pounds * 100) % 100 !== 0;
  const value = pounds.toLocaleString("en-US", {
    minimumFractionDigits: hasFraction ? 2 : 0,
    maximumFractionDigits: 2,
  });
  return `${value} ج.م`;
}

export const SHIPPING_FLAT = 7000;
export const FREE_SHIPPING_FROM = 200000;

export function shippingFor(subtotal: number): number {
  if (subtotal <= 0) return 0;
  return subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FLAT;
}
