export const NGN_RATE = 1500;
export function toNGN(usd: number) {
  return Math.round(usd * NGN_RATE);
}
export function formatNGN(ngn: number) {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(ngn);
}
