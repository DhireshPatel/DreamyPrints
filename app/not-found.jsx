import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container" style={{ padding: "100px 24px", textAlign: "center" }}>
      <p style={{ fontFamily: "var(--font-serif)", fontSize: 22, color: "var(--sage-dark)", marginBottom: 10 }}>
        404
      </p>
      <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(28px, 4vw, 40px)", marginBottom: 16, color: "var(--charcoal)" }}>
        We couldn&apos;t find that page.
      </h1>
      <p style={{ color: "var(--charcoal-light)", marginBottom: 28 }}>
        The page you&apos;re looking for may have moved or doesn&apos;t exist.
      </p>
      <Link href="/shop" className="btn btnPrimary">
        Continue Shopping
      </Link>
    </div>
  );
}
