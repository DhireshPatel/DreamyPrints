import Image from "next/image";
import WhatsAppButton from "@/components/WhatsAppButton";
import styles from "./about.module.css";

export const metadata = {
  title: "About Us",
  description:
    "Learn about Dreamy Prints — a personalized gifting brand making customized keychains, mugs, t-shirts, frames and Raksha Bandhan gifts.",
};

const values = [
  {
    title: "Personal, Always",
    text: "Every product we make starts with something of yours — a photo, a name, a memory.",
  },
  {
    title: "Crafted With Care",
    text: "We take our time with every order, because a personalized gift deserves attention to detail.",
  },
  {
    title: "Effortless Ordering",
    text: "No complicated checkout. Just pick a product, message us, and we take it from there.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <section className={styles.hero}>
        <div className="container">
          <h1 className={styles.heading}>About Dreamy Prints</h1>
          <p className={styles.subtext}>
            We&apos;re a personalized gifting studio that turns your photos,
            memories and inside jokes into gifts your people will actually
            keep.
          </p>
        </div>
      </section>

      <section className="container">
        <div className={styles.storyWrap}>
          <div className={styles.storyImage}>
            <Image
              src="/products/rakhi-combo.svg"
              alt="Dreamy Prints personalized gifts"
              width={480}
              height={360}
            />
          </div>
          <div className={styles.storyText}>
            <p>
              Dreamy Prints began with a simple idea: gifts feel better when
              they&apos;re made for one specific person, not picked off a
              shelf for anyone.
            </p>
            <p>
              What started as a small circle of custom keychains and mugs
              made for friends has grown into a full catalogue of
              personalized gifts — each one built around your photos, your
              text, and your story.
            </p>
            <p>
              This Raksha Bandhan, we&apos;re focused on one thing: helping
              you turn a bond into something they can hold onto — a rakhi,
              a mug, a frame, a keychain — made just for them.
            </p>
            <WhatsAppButton label="Chat With Us" />
          </div>
        </div>
      </section>

      <section className="section" style={{ backgroundColor: "var(--white)", borderTop: "1px solid var(--border)" }}>
        <div className="container">
          <div className="sectionHeader">
            <span className="eyebrow">What we stand for</span>
            <h2 className="sectionHeading">Our Values</h2>
          </div>
          <div className={styles.valuesGrid}>
            {values.map((value) => (
              <div key={value.title} className={styles.valueCard}>
                <h3 className={styles.valueTitle}>{value.title}</h3>
                <p className={styles.valueText}>{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
