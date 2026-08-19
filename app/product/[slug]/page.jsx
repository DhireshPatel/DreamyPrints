import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { getAllProducts, getProductBySlug } from "@/data/products";
import { formatPrice, getDiscountPercent } from "@/lib/utils";
import WhatsAppButton from "@/components/WhatsAppButton";
import ProductGallery from "@/components/ProductGallery";
import styles from "./product.module.css";

export function generateStaticParams() {
  return getAllProducts().map((product) => ({ slug: product.slug }));
}

export function generateMetadata({ params }) {
  const product = getProductBySlug(params.slug);

  if (!product) {
    return { title: "Product Not Found" };
  }

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: `${product.name} | Dreamy Prints`,
      description: product.description,
      images: [product.image],
    },
  };
}

const personalizeSteps = [
  { num: "01", text: "Choose your product." },
  { num: "02", text: "Send us your photo/text/design on WhatsApp." },
  { num: "03", text: "We prepare your personalized product." },
  { num: "04", text: "We confirm the order and delivery details." },
];

export default function ProductPage({ params }) {
  const product = getProductBySlug(params.slug);

  if (!product) {
    notFound();
  }

  const discount = getDiscountPercent(product.price, product.originalPrice);

  return (
    <div className={styles.wrap}>
      <div className="container">
        <p className={styles.breadcrumbs}>
          <Link href="/">Home</Link> / <Link href="/shop">Shop</Link> /{" "}
          {product.name}
        </p>

        <div className={styles.layout}>
          <ProductGallery images={product.images || [product.image]} name={product.name} />

          <div>
            <div className={styles.badgeRow}>
              {product.badge ? (
                <span className={styles.badge}>{product.badge}</span>
              ) : null}
              <span className={styles.rakhiBadge}>Raksha Bandhan Pick</span>
            </div>

            <p className={styles.category}>{product.category}</p>
            <h1 className={styles.name}>{product.name}</h1>

            <div className={styles.priceRow}>
              <span className={styles.price}>{formatPrice(product.price)}</span>
              {product.originalPrice ? (
                <span className={styles.originalPrice}>
                  {formatPrice(product.originalPrice)}
                </span>
              ) : null}
            </div>
            {discount > 0 ? (
              <p className={styles.discount}>{discount}% OFF</p>
            ) : null}

            <p className={styles.desc}>{product.description}</p>

            <div className={styles.ctaRow}>
              <WhatsAppButton
                productName={product.name}
                price={product.price}
                slug={product.slug}
              />
              <Link href="/shop" className="btn btnOutline">
                Continue Shopping
              </Link>
            </div>

            <div className={styles.infoBlock}>
              <p className={styles.infoTitle}>Features</p>
              <div className={styles.featureList}>
                {product.features.map((feature) => (
                  <div key={feature} className={styles.featureItem}>
                    <CheckCircle2 size={16} />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.infoBlock}>
              <p className={styles.infoTitle}>Personalization</p>
              <p className={styles.deliveryText}>
                This product is personalized specially for you. After
                ordering, simply send your photo, text or design on
                WhatsApp and we&apos;ll take care of the rest.
              </p>
            </div>

            <div className={styles.infoBlock}>
              <p className={styles.infoTitle}>Delivery</p>
              <p className={styles.deliveryText}>
                Orders are typically prepared and dispatched within 2–4
                business days. Exact delivery timelines will be shared with
                you on WhatsApp after confirming your order.
              </p>
            </div>
          </div>
        </div>

        <div className={styles.personalizeSection}>
          <div className="sectionHeader" style={{ marginBottom: 32 }}>
            <span className="eyebrow">Simple process</span>
            <h2 className="sectionHeading">How to Personalize</h2>
          </div>

          <div className={styles.stepsGrid}>
            {personalizeSteps.map((step) => (
              <div key={step.num} className={styles.step}>
                <div className={styles.stepNum}>{step.num}</div>
                <p className={styles.stepText}>{step.text}</p>
              </div>
            ))}
          </div>

          <p className={styles.note}>
            After clicking &ldquo;Order on WhatsApp&rdquo;, simply send us
            the photo, text or design you want printed.
          </p>
        </div>
      </div>
    </div>
  );
}
