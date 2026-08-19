import { Heart, Sparkles, MessageCircle, Gem } from "lucide-react";
import styles from "./WhyChooseUs.module.css";

const items = [
  {
    icon: Sparkles,
    title: "Made Just for You",
    text: "Every product is personalized according to your idea.",
  },
  {
    icon: Heart,
    title: "Memorable Gifts",
    text: "Turn your favorite moments into something you can keep.",
  },
  {
    icon: MessageCircle,
    title: "Easy WhatsApp Ordering",
    text: "No complicated checkout. Just choose your product and message us.",
  },
  {
    icon: Gem,
    title: "Made With Care",
    text: "Every personalized order is prepared with attention to detail.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section">
      <div className="container">
        <div className="sectionHeader">
          <span className="eyebrow">Why Dreamy Prints</span>
          <h2 className="sectionHeading">Why Choose Dreamy Prints</h2>
        </div>

        <div className={styles.grid}>
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className={styles.card}>
                <div className={styles.iconWrap}>
                  <Icon size={20} />
                </div>
                <h3 className={styles.title}>{item.title}</h3>
                <p className={styles.text}>{item.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
