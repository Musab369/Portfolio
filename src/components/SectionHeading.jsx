import Reveal from "./Reveal.jsx";
import styles from "./SectionHeading.module.css";

export default function SectionHeading({ id, index, eyebrow, title, intro }) {
  return (
    <Reveal className={styles.wrap}>
      <p className={styles.eyebrow}>
        {index && <span className={styles.index}>{index}</span>}
        {eyebrow}
      </p>
      <h2 id={id} className={styles.title}>
        {title}
      </h2>
      {intro && <p className={styles.intro}>{intro}</p>}
    </Reveal>
  );
}
