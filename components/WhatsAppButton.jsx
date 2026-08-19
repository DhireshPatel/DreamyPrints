"use client";

import { MessageCircle } from "lucide-react";
import { createWhatsAppUrl, createGenericWhatsAppUrl } from "@/lib/whatsapp";

/**
 * Reusable WhatsApp CTA button.
 *
 * If productName + price + slug are provided, generates a product-specific
 * pre-filled message including the exact product URL.
 * Otherwise falls back to a generic enquiry message.
 */
export default function WhatsAppButton({
  productName,
  price,
  slug,
  label = "Order on WhatsApp",
  variant = "primary",
  size = "md",
  fullWidth = false,
  className = "",
  showIcon = true,
}) {
  function handleClick() {
    const url = productName
      ? createWhatsAppUrl({ productName, price, slug })
      : createGenericWhatsAppUrl();
    window.open(url, "_blank", "noopener,noreferrer");
  }

  const variantClass = variant === "outline" ? "btnOutline" : "btnWhatsapp";
  const sizeClass = size === "sm" ? "btnSm" : "";
  const widthClass = fullWidth ? "btnFull" : "";

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`btn ${variantClass} ${sizeClass} ${widthClass} ${className}`}
      aria-label={label}
    >
      {showIcon && <MessageCircle size={size === "sm" ? 16 : 18} strokeWidth={2.2} />}
      {label}
    </button>
  );
}
