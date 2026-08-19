import Link from "next/link";
import {
  Key,
  Coffee,
  Shirt,
  Image as ImageIcon,
  Milk,
  Square,
  Gift,
} from "lucide-react";
import { categoryMeta } from "@/data/products";
import styles from "./ShopByCategory.module.css";

const ICONS = {
  Key,
  Coffee,
  Shirt,
  Image: ImageIcon,
  Milk,
  Square,
  Gift,
};

export default function ShopByCategory() {
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <div className="sectionHeader">
          <span className="eyebrow">Browse</span>
          <h2 className="sectionHeading">Shop by Category</h2>
          <p className="sectionSubheading" style={{ marginInline: "auto" }}>
            Find the perfect personalized gift for your bond.
          </p>
        </div>

        <div className={styles.grid}>
          {categoryMeta.map((cat) => {
            const Icon = ICONS[cat.icon];
            return (
              <Link
                key={cat.name}
                href={`/shop?category=${encodeURIComponent(cat.name)}`}
                className={styles.card}
              >
                <span className={styles.iconWrap}>
                  <Icon size={22} />
                </span>
                <span className={styles.label}>{cat.name}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
