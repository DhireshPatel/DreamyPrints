import { Gift, Heart, Sparkles } from "lucide-react";
import styles from "./EmotionalSection.module.css";

const cards = [
  {
    icon: Gift,
    title: "For Your Sister",
    text: "Because she deserves a gift that feels like it was made just for her.",
  },
  {
    icon: Heart,
    title: "For Your Brother",
    text: "Turn your funniest memories into a gift he'll never forget.",
  },
  {
    icon: Sparkles,
    title: "For Your Favorite Person",
    text: "Because every special bond deserves something personal.",
  },
];

export default function EmotionalSection() {
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <div className="sectionHeader">
          <h2 className="sectionHeading">
            Some Bonds Deserve More Than Just a Gift.
          </h2>
          <p className="sectionSubheading" style={{ marginInline: "auto" }}>
            This Raksha Bandhan, turn your favorite memories into something
            they can keep forever.
          </p>
        </div>

        <div className={styles.grid}>
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.title} className={styles.card}>
                <div className={styles.iconWrap}>
                  <Icon size={20} />
                </div>
                <h3 className={styles.cardTitle}>{card.title}</h3>
                <p className={styles.cardText}>{card.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
