import Button from "../components/Button.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { services } from "../content/siteContent.js";
import styles from "./Services.module.css";

export default function Services() {
  return (
    <section id="services" className="section container" aria-labelledby="services-title">
      <SectionHeading
        id="services-title"
        index="05"
        eyebrow="Services"
        title="Work I can take on"
        intro="Freelance projects I can design and build, from first sketch to a deployed site."
      />

      <ul className={styles.grid}>
        {services.map((s, i) => (
          <Reveal as="li" key={s.title} delay={i * 100} className={styles.card}>
            <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </Reveal>
        ))}
      </ul>

      <Reveal className={styles.cta}>
        <Button href="#contact">Discuss a project</Button>
      </Reveal>
    </section>
  );
}
