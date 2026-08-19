import { MessageCircle, Instagram, Clock } from "lucide-react";
import { SOCIAL } from "@/config/site";
import WhatsAppButton from "@/components/WhatsAppButton";
import styles from "./contact.module.css";

export const metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Dreamy Prints on WhatsApp or Instagram to order personalized gifts and Raksha Bandhan specials.",
};

export default function ContactPage() {
  return (
    <div>
      <section className={styles.hero}>
        <div className="container">
          <h1 className={styles.heading}>Let&apos;s Talk</h1>
          <p className={styles.subtext}>
            The easiest way to order or ask a question is on WhatsApp — no
            forms, no waiting. We usually reply within a few hours.
          </p>
        </div>
      </section>

      <section className="container">
        <div className={styles.grid}>
          <div className={styles.card}>
            <div className={styles.iconWrap}>
              <MessageCircle size={20} />
            </div>
            <h3 className={styles.cardTitle}>Order on WhatsApp</h3>
            <p className={styles.cardText}>
              Tell us what you&apos;d like personalized — a photo, a name, a
              message — and we&apos;ll guide you through the rest.
            </p>
            <WhatsAppButton />
          </div>

          <div className={styles.card}>
            <div className={styles.iconWrap}>
              <Instagram size={20} />
            </div>
            <h3 className={styles.cardTitle}>Follow Along</h3>
            <p className={styles.cardText}>
              See our latest personalized gifts, behind-the-scenes prints,
              and Raksha Bandhan drops on Instagram.
            </p>
            <a
              href={SOCIAL.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btnOutline"
            >
              Visit Instagram
            </a>
          </div>

          <div className={styles.card}>
            <div className={styles.iconWrap}>
              <Clock size={20} />
            </div>
            <h3 className={styles.cardTitle}>Response Time</h3>
            <p className={styles.cardText}>
              We typically respond to WhatsApp messages within a few hours,
              every day. Orders are prepared and dispatched within 2–4
              business days.
            </p>
          </div>

          <div className={styles.card}>
            <div className={styles.iconWrap}>
              <MessageCircle size={20} />
            </div>
            <h3 className={styles.cardTitle}>Not Sure What to Order?</h3>
            <p className={styles.cardText}>
              Browse our full catalogue and pick a gift, or message us and
              we&apos;ll help you choose the right one for your bond.
            </p>
            <a href="/shop" className="btn btnPrimary">
              Shop Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
