import { marqueeItems } from "../content";
import styles from "./Marquee.module.css";

function Track({ items, reverse }: { items: string[]; reverse?: boolean }) {
  return (
    <div className={`${styles.track} ${reverse ? styles.reverse : ""}`}>
      {/* The list repeats once so the loop is seamless; the copy is hidden from screen readers. */}
      {[0, 1].map((copy) => (
        <ul key={copy} className={styles.list} aria-hidden={copy === 1 ? true : undefined}>
          {items.map((item) => (
            <li key={item} className={styles.item}>
              {item}
              <span className={styles.star} aria-hidden="true">
                ✦
              </span>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

export default function Marquee() {
  const reversed = [...marqueeItems].reverse();
  return (
    <section className={styles.marquee} aria-label="Technologies I work with">
      <div className={`${styles.band} ${styles.back}`}>
        <Track items={reversed} reverse />
      </div>
      <div className={`${styles.band} ${styles.front}`}>
        <Track items={marqueeItems} />
      </div>
    </section>
  );
}
