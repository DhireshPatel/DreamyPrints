import { categories } from "@/data/products";
import styles from "./CategoryFilter.module.css";

export default function CategoryFilter({ active, onChange }) {
  return (
    <div className={styles.filters}>
      {categories.map((cat) => (
        <button
          key={cat}
          type="button"
          className={`${styles.chip} ${active === cat ? styles.chipActive : ""}`}
          onClick={() => onChange(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
