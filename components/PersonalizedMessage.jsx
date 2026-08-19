import styles from "./PersonalizedMessage.module.css";

export default function PersonalizedMessage() {
  return (
    <section className={`section ${styles.band}`}>
      <div className="container">
        <div className={styles.inner}>
          <p className={styles.quote}>
            A gift means more when it&apos;s <span>made for one person only</span> —
            not picked off a shelf, but made from a memory only the two of you share.
          </p>
          <p className={styles.attribution}>Dreamy Prints</p>
        </div>
      </div>
    </section>
  );
}
