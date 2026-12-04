import Placeholder from "../components/Placeholder.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { skills } from "../content/siteContent.js";
import styles from "./Skills.module.css";

export default function Skills() {
  return (
    <section id="skills" className="section container" aria-labelledby="skills-title">
      <SectionHeading
        id="skills-title"
        index="04"
        eyebrow="Skills"
        title="What I work with"
        intro="Only technologies and concepts I have actually used."
      />

      {skills.length === 0 ? (
        <Placeholder>
          No skills added yet. In siteContent.js, list only what you really know, grouped for
          example as Languages, ML and data, Web and interactive.
        </Placeholder>
      ) : (
        <div className={styles.grid}>
          {skills.map((g, i) => (
            <Reveal as="section" key={g.group} delay={i * 90} className={styles.group} aria-label={g.group}>
              <h3>{g.group}</h3>
              <ul>
                {g.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}
