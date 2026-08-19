"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu } from "lucide-react";
import WhatsAppButton from "./WhatsAppButton";
import MobileMenu from "./MobileMenu";
import styles from "./Navbar.module.css";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/shop?category=Raksha%20Bandhan%20Combos", label: "Raksha Bandhan" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={styles.navbar}>
      <div className={styles.inner}>
        <Link
          href="/"
          className={styles.logoLink}
          aria-label="Dreamy Prints home"
        >
          <Image
            src="/logo.png"
            alt="Dreamy Prints logo"
            width={160}
            height={58}
            className={styles.logo}
            priority
          />
          <h2 className={styles.logoText}>Dreamy Prints</h2>
        </Link>
        <nav className={styles.links}>
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className={styles.right}>
          <span className={styles.desktopCta}>
            <WhatsAppButton size="sm" />
          </span>
          <button
            type="button"
            className={styles.hamburger}
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={26} />
          </button>
        </div>
      </div>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}
