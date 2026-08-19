import Link from "next/link";
import { Sparkles } from "lucide-react";
import ProductGrid from "./ProductGrid";
import { getAllProducts } from "@/data/products";

export default function FeaturedProducts() {
  const products = getAllProducts().slice(0, 8);

  return (
    <section className="section">
      <div className="container">
        <div className="sectionHeader">
          <span className="eyebrow" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <Sparkles size={13} /> Handpicked for the season
          </span>
          <h2 className="sectionHeading">Raksha Bandhan Favorites</h2>
          <p className="sectionSubheading" style={{ marginInline: "auto" }}>
            Personalized gifts made for unforgettable moments.
          </p>
        </div>

        <ProductGrid products={products} />

        <div style={{ display: "flex", justifyContent: "center", marginTop: 40 }}>
          <Link href="/shop" className="btn btnPrimary">
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
}
