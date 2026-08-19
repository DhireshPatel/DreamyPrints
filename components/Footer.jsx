import Image from "next/image";
import Link from "next/link";
import { Instagram, MessageCircle, Heart } from "lucide-react";
import { SOCIAL } from "@/config/site";
import { createGenericWhatsAppUrl } from "@/lib/whatsapp";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div>
            <Image
              src="/logo.png"
              alt="Dreamy Prints"
              width={160}
              height={58}
              className={styles.brand}
            />
            <p className={styles.tagline}>
              Personalized gifts made for your special moments.
            </p>
          </div>

          <div>
            <p className={styles.colTitle}>Explore</p>
            <div className={styles.colLinks}>
              <Link href="/">Home</Link>
              <Link href="/shop">Shop</Link>
              <Link href="/about">About</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/shop?category=Raksha%20Bandhan%20Combos">
                Raksha Bandhan
              </Link>
            </div>
          </div>

          <div>
            <p className={styles.colTitle}>Contact</p>
            <div className={styles.colLinks}>
              <a
                href={createGenericWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "flex", alignItems: "center", gap: 8 }}
              >
                <MessageCircle size={15} /> WhatsApp
              </a>
              <a
                href={SOCIAL.instagram}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "flex", alignItems: "center", gap: 8 }}
              >
                <Instagram size={15} /> Instagram
              </a>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>© 2026 Dreamy Prints. All rights reserved.</p>
          <p className={styles.made} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
            Made with <Heart size={13} fill="currentColor" /> for every special bond.
          </p>
        </div>
      </div>
    </footer>
  );
}
