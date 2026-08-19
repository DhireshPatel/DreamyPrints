import Link from "next/link";
import { Heart } from "lucide-react";
import WhatsAppButton from "./WhatsAppButton";
import styles from "./RakshaBandhanCTA.module.css";

export default function RakshaBandhanCTA() {
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.box}>
          <span
            className={styles.thread}
            style={{ width: 160, height: 160, top: -60, left: -40 }}
          />
          <span
            className={styles.thread}
            style={{ width: 120, height: 120, bottom: -50, right: -30 }}
          />

          <h2 className={styles.heading} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
            This Raksha Bandhan, Gift a Memory. <Heart size={30} fill="currentColor" />
          </h2>
          <p className={styles.text}>
            Because the best gifts aren&apos;t always expensive. They&apos;re
            personal.
          </p>

          <div className={styles.ctaRow}>
            <Link href="/shop" className="btn btnPrimary">
              Shop Raksha Bandhan Gifts
            </Link>
            <WhatsAppButton variant="outline" />
          </div>
        </div>
      </div>
    </section>
  );
}
