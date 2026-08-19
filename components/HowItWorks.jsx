import Link from "next/link";
import styles from "./HowItWorks.module.css";

const steps = [
  { num: "01", title: "Choose Your Gift", text: "Browse the catalogue and pick a product you love." },
  { num: "02", title: "Send Your Photo / Text", text: "Message us your photo, text or design on WhatsApp." },
  { num: "03", title: "We Create It", text: "Your personalized product is carefully prepared." },
  { num: "04", title: "Receive Your Gift", text: "We confirm details and get it delivered to you." },
];

export default function HowItWorks() {
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <div className="sectionHeader">
          <span className="eyebrow">Simple &amp; Easy</span>
          <h2 className="sectionHeading">How It Works</h2>
        </div>

        <div className={styles.steps}>
          {steps.map((step) => (
            <div key={step.num} className={styles.step}>
              <div className={styles.num}>{step.num}</div>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepText}>{step.text}</p>
            </div>
          ))}
        </div>

        <div className={styles.ctaBox}>
          <p className={styles.ctaHeading}>
            Ready to create something special?
          </p>
          <Link href="/shop" className="btn btnPrimary">
            Start Your Order
          </Link>
        </div>
      </div>
    </section>
  );
}
