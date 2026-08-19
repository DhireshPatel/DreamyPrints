"use client";

import { useMemo, useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import CategoryFilter from "@/components/CategoryFilter";
import SearchBar from "@/components/SearchBar";
import ProductGrid from "@/components/ProductGrid";
import { getAllProducts } from "@/data/products";
import styles from "./shop.module.css";

function ShopContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";

  const [category, setCategory] = useState(initialCategory);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("popular");

  useEffect(() => {
    setCategory(searchParams.get("category") || "All");
  }, [searchParams]);

  const allProducts = getAllProducts();

  const products = useMemo(() => {
    let list = allProducts;

    if (category !== "All") {
      list = list.filter((p) => p.category === category);
    }

    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    const sorted = [...list];
    if (sort === "price-asc") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sort === "price-desc") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sort === "newest") {
      sorted.sort((a, b) => Number(b.isNew) - Number(a.isNew));
    }
    // "popular" keeps the default catalogue order

    return sorted;
  }, [allProducts, category, query, sort]);

  return (
    <>
      <div className="container">
        <div className={styles.toolbar}>
          <div className={styles.toolbarTop}>
            <CategoryFilter active={category} onChange={setCategory} />
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <SearchBar value={query} onChange={setQuery} />
              <select
                className={styles.sortSelect}
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                aria-label="Sort products"
              >
                <option value="popular">Popular</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="newest">Newest</option>
              </select>
            </div>
          </div>
        </div>

        <p className={styles.resultCount}>
          {products.length} product{products.length !== 1 ? "s" : ""}
        </p>

        <ProductGrid products={products} />
      </div>
    </>
  );
}

export default function ShopClient() {
  return (
    <div className={styles.body}>
      <div className={styles.header}>
        <h1 className={styles.heading}>Shop Personalized Gifts</h1>
        <p className={styles.subheading}>
          Choose a gift. Personalize your memory. Make it special.
        </p>
      </div>

      <Suspense fallback={null}>
        <ShopContent />
      </Suspense>
    </div>
  );
}
