import { WHATSAPP_NUMBER } from "@/config/site";

// Returns the current site origin, safely, on both server and client.
function getOrigin() {
  if (typeof window !== "undefined" && window.location?.origin) {
    return window.location.origin;
  }
  return "";
}

/**
 * Builds a wa.me URL with a pre-filled, encoded message for a specific product.
 */
export function createWhatsAppUrl({ productName, price, slug }) {
  const origin = getOrigin();
  const productUrl = slug ? `${origin}/product/${slug}` : origin;

  const lines = [
    "Hello Dreamy Prints! 👋",
    "",
    "I want to order this product:",
    "",
    `Product: ${productName}`,
    `Price: ₹${price}`,
    "",
    "Product Link:",
    productUrl,
    "",
    "Please let me know the next steps for placing my order.",
  ];

  const message = lines.join("\n");
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds a wa.me URL with a generic enquiry message,
 * for buttons that aren't tied to a specific product.
 */
export function createGenericWhatsAppUrl() {
  const message = [
    "Hello Dreamy Prints! 👋",
    "",
    "I would like to know more about your customized products and Raksha Bandhan gifts.",
  ].join("\n");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/**
 * Opens a WhatsApp URL in a new tab/app.
 */
export function openWhatsApp(url) {
  if (typeof window !== "undefined") {
    window.open(url, "_blank", "noopener,noreferrer");
  }
}
