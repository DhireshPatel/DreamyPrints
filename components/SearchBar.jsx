import { Search } from "lucide-react";
import styles from "./SearchBar.module.css";

export default function SearchBar({ value, onChange, placeholder = "Search products..." }) {
  return (
    <div className={styles.wrap}>
      <Search size={16} className={styles.icon} />
      <input
        type="text"
        className={styles.input}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search products"
      />
    </div>
  );
}
