"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import WhatsAppButton from "./WhatsAppButton";
import styles from "./MobileMenu.module.css";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/shop?category=Raksha%20Bandhan%20Combos", label: "Raksha Bandhan" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function MobileMenu({ open, onClose }) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  return (
    <>
      <div className={styles.overlay} onClick={onClose} />
      <div className={styles.drawer} role="dialog" aria-modal="true">
        <div className={styles.drawerHeader}>
          <Image
            src="/logo.png"
            alt="Dreamy Prints"
            width={140}
            height={50}
            className={styles.logo}
          />
          <button
            type="button"
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Close menu"
          >
            <X size={26} />
          </button>
        </div>

        <nav className={styles.drawerLinks}>
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} onClick={onClose}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className={styles.drawerFooter}>
          <WhatsAppButton fullWidth />
        </div>
      </div>
    </>
  );
}
