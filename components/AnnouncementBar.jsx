import { Gift } from "lucide-react";
import styles from "./AnnouncementBar.module.css";

export default function AnnouncementBar() {
  return (
    <div className={styles.bar}>
      <p className={styles.inner}>
        <Gift size={13} style={{ verticalAlign: "-2px", marginRight: 6 }} />
        <span>Raksha Bandhan Special</span> — Personalized Gifts Starting
        at ₹99 | Order on WhatsApp
      </p>
    </div>
  );
}
