"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import styles from "./ProductGallery.module.css";

/**
 * Flipkart-style product gallery: one large main image with a
 * thumbnail strip below. Clicking a thumbnail switches the main
 * image, and prev/next arrows cycle through all photos (wrapping
 * around at the first/last image).
 */
export default function ProductGallery({ images, name }) {
  const gallery = images && images.length > 0 ? images : [];
  const [activeIndex, setActiveIndex] = useState(0);

  if (gallery.length === 0) return null;

  function goPrev() {
    setActiveIndex((i) => (i === 0 ? gallery.length - 1 : i - 1));
  }

  function goNext() {
    setActiveIndex((i) => (i === gallery.length - 1 ? 0 : i + 1));
  }

  return (
    <div className={styles.gallery}>
      <div className={styles.mainWrap}>
        <Image
          key={activeIndex}
          src={gallery[activeIndex]}
          alt={`${name} — photo ${activeIndex + 1}`}
          width={700}
          height={700}
          className={styles.mainImage}
          priority
        />

        {gallery.length > 1 ? (
          <>
            <button
              type="button"
              className={`${styles.navBtn} ${styles.navPrev}`}
              onClick={goPrev}
              aria-label="Previous photo"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              className={`${styles.navBtn} ${styles.navNext}`}
              onClick={goNext}
              aria-label="Next photo"
            >
              <ChevronRight size={20} />
            </button>
            <span className={styles.counter}>
              {activeIndex + 1} / {gallery.length}
            </span>
          </>
        ) : null}
      </div>

      {gallery.length > 1 ? (
        <div className={styles.thumbRow}>
          {gallery.map((src, index) => (
            <button
              key={src}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`${styles.thumb} ${
                index === activeIndex ? styles.thumbActive : ""
              }`}
              aria-label={`View photo ${index + 1}`}
              aria-current={index === activeIndex}
            >
              <Image src={src} alt="" width={120} height={120} />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
