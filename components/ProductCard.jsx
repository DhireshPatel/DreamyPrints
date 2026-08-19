import Image from "next/image";
import Link from "next/link";
import WhatsAppButton from "./WhatsAppButton";
import { formatPrice, getDiscountPercent } from "@/lib/utils";
import styles from "./ProductCard.module.css";

export default function ProductCard({ product }) {
  const discount = getDiscountPercent(product.price, product.originalPrice);

  return (
    <div className={styles.card}>
      <Link href={`/product/${product.slug}`} className={styles.imageWrap}>
        {product.badge ? (
          <span className={styles.badge}>{product.badge}</span>
        ) : null}
        {discount > 0 ? (
          <span className={styles.discountBadge}>{discount}% OFF</span>
        ) : null}
        <Image
          src={product.image}
          alt={product.name}
          width={500}
          height={500}
          className={styles.image}
        />
      </Link>

      <div className={styles.body}>
        <span className={styles.category}>{product.category}</span>
        <Link href={`/product/${product.slug}`}>
          <h3 className={styles.name}>{product.name}</h3>
        </Link>
        <p className={styles.desc}>{product.description}</p>

        <div className={styles.priceRow}>
          <span className={styles.price}>{formatPrice(product.price)}</span>
          {product.originalPrice ? (
            <span className={styles.originalPrice}>
              {formatPrice(product.originalPrice)}
            </span>
          ) : null}
        </div>

        <div className={styles.actions}>
          <Link href={`/product/${product.slug}`} className="btn btnOutline btnSm">
            View Product
          </Link>
          <WhatsAppButton
            productName={product.name}
            price={product.price}
            slug={product.slug}
            label="Order"
            size="sm"
          />
        </div>
      </div>
    </div>
  );
}
