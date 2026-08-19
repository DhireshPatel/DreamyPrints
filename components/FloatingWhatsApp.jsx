"use client";

import { MessageCircle } from "lucide-react";
import { createGenericWhatsAppUrl } from "@/lib/whatsapp";
import styles from "./FloatingWhatsApp.module.css";

export default function FloatingWhatsApp() {
  function handleClick() {
    window.open(createGenericWhatsAppUrl(), "_blank", "noopener,noreferrer");
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={styles.floating}
      aria-label="Order on WhatsApp"
    >
      <MessageCircle size={26} strokeWidth={2.2} />
    </button>
  );
}
