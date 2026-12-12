/**
 * Prices are stored in cents. Format only at the edge (UI).
 *   formatPrice(120000)  -> "$1,200"
 *   formatPrice(9550)    -> "$95.50"
 */
export function formatPrice(cents, currency = "USD", locale = "en-US") {
  const hasCents = cents % 100 !== 0;

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: hasCents ? 2 : 0,
  }).format(cents / 100);
}
