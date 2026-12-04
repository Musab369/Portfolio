import FieldText from "../components/FieldText.jsx";
import Placeholder from "../components/Placeholder.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { about } from "../content/siteContent.js";
import styles from "./About.module.css";

export default function About() {
  return (
    <section id="about" className="section container" aria-labelledby="about-title">
      <SectionHeading id="about-title" index="03" eyebrow="About" title="The person behind the code" />

      <div className={styles.layout}>
        <Reveal as="dl" className={styles.facts}>
          {about.facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>
                <FieldText v={f.value} inline />
              </dd>
            </div>
          ))}
        </Reveal>

        <div className={styles.story}>
          <Reveal as="section" aria-labelledby="about-journey">
            <h3 id="about-journey">The journey</h3>
            <div className={styles.text}>
              <FieldText v={about.journey} />
            </div>
          </Reveal>

          <Reveal as="section" delay={100} aria-labelledby="about-goals">
            <h3 id="about-goals">Where I'm headed</h3>
            <div className={styles.text}>
              <FieldText v={about.goals} />
            </div>
          </Reveal>

          <Reveal as="section" delay={200} aria-labelledby="about-interests">
            <h3 id="about-interests">What I'm curious about</h3>
            {about.interests.length === 0 ? (
              <Placeholder>add the topics you are genuinely interested in</Placeholder>
            ) : (
              <ul className={styles.chips}>
                {about.interests.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
