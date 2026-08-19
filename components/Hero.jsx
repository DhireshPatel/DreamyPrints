import Image from "next/image";
import Link from "next/link";
import { Sparkles, Heart, Gift } from "lucide-react";
import WhatsAppButton from "./WhatsAppButton";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <span
        className={styles.dot}
        style={{ width: 8, height: 8, top: 40, left: "6%" }}
      />
      <span
        className={styles.dot}
        style={{ width: 12, height: 12, top: 120, right: "10%" }}
      />
      <span
        className={styles.dot}
        style={{ width: 6, height: 6, bottom: 60, left: "14%" }}
      />

      <div className={styles.inner}>
        <div className="fadeInUp">
          <span className={styles.badge}>
            <Sparkles size={14} /> RAKSHA BANDHAN SPECIAL
          </span>

          <h1 className={styles.heading}>
            Make Your Bond a Little More Personal.
          </h1>

          <p className={styles.subtext}>
            Customized gifts made with your memories, your photos and your
            special moments.
          </p>

          <div className={styles.ctaRow}>
            <Link href="/shop" className="btn btnPrimary">
              Shop Raksha Bandhan Gifts
            </Link>
            <WhatsAppButton variant="outline" />
          </div>
        </div>

        <div className={`${styles.visual} floatSlow`}>
          <div className={styles.visualFrame}>
            <Image
              src="/products/rakhi-combo-1.png"
              alt="Personalized Raksha Bandhan gift combo from Dreamy Prints"
              width={420}
              height={420}
              priority
            />
          </div>
          <div className={`${styles.floatCard} ${styles.floatCardOne}`}>
            <Heart size={14} color="var(--sage-dark)" /> Made with love
          </div>
          <div className={`${styles.floatCard} ${styles.floatCardTwo}`}>
            <Gift size={14} color="var(--sage-dark)" /> Starting at ₹99
          </div>
        </div>
      </div>
    </section>
  );
}
