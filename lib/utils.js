// Formats a number as an Indian Rupee display string, e.g. 1999 -> "₹1,999"
export function formatPrice(value) {
  if (value === null || value === undefined) return "";
  return `₹${Number(value).toLocaleString("en-IN")}`;
}

// Calculates a whole-number discount percentage from an original and sale price.
export function getDiscountPercent(price, originalPrice) {
  if (!originalPrice || originalPrice <= price) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}
