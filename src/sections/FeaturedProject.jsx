import Button from "../components/Button.jsx";
import Placeholder from "../components/Placeholder.jsx";
import Reveal from "../components/Reveal.jsx";
import ScreenshotGallery from "../components/ScreenshotGallery.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { featuredProject as p, isPlaceholder } from "../content/siteContent.js";
import styles from "./FeaturedProject.module.css";

function ProjectLink({ href, variant, children }) {
  if (isPlaceholder(href)) {
    return <Placeholder inline>{children} link needed</Placeholder>;
  }
  return (
    <Button href={href} variant={variant}>
      {children}
    </Button>
  );
}

function Column({ title, items, hint, delay, render }) {
  return (
    <Reveal as="section" delay={delay} className={styles.col} aria-label={title}>
      <h3 className={styles.colTitle}>{title}</h3>
      {items.length === 0 ? (
        <Placeholder>{hint}</Placeholder>
      ) : (
        <ol className={styles.list}>{items.map(render)}</ol>
      )}
    </Reveal>
  );
}

export default function FeaturedProject() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="projects" className="section container" aria-labelledby="projects-title">
      <SectionHeading
        id="projects-title"
        index="01"
        eyebrow="Featured project"
        title="Projects"
      />

      <button
        type="button"
        className={styles.projectCard}
        aria-expanded={expanded}
        aria-controls="featured-project-details"
        onClick={() => setExpanded((open) => !open)}
      >
        <span className={styles.projectName}>{p.name}</span>
        <span className={styles.projectHint}>{expanded ? "Close project details" : "View project details"}</span>
        <span className={`${styles.chevron} ${expanded ? styles.chevronOpen : ""}`} aria-hidden="true">⌄</span>
      </button>

      <div
        id="featured-project-details"
        className={`${styles.details} ${expanded ? styles.detailsOpen : ""}`}
        aria-hidden={!expanded}
        inert={!expanded}
      >
      <div className={styles.detailsInner}>
      <div className={styles.intro}>
        <Reveal className={styles.summary}>
          {isPlaceholder(p.summary) ? (
            <Placeholder>{p.summary.replace(/^\[PLACEHOLDER:\s*|\]$/g, "")}</Placeholder>
          ) : (
            <p>{p.summary}</p>
          )}
        </Reveal>

        <Reveal delay={120} className={styles.side}>
          <div className={styles.actions}>
            <ProjectLink href={p.liveDemo}>Live link</ProjectLink>
            <ProjectLink href={p.repo} variant="ghost">
              Source code
            </ProjectLink>
          </div>

          <div className={styles.stack}>
            <h3 className={styles.miniTitle}>Built with</h3>
            {p.stack.length === 0 ? (
              <Placeholder inline>add the technologies you really used</Placeholder>
            ) : (
              <ul className={styles.chips}>
                {p.stack.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            )}
          </div>
        </Reveal>
      </div>

      <ScreenshotGallery screenshots={p.screenshots} projectName={p.name} />

      <div className={styles.columns}>
        <Column
          title="Features"
          items={p.features}
          delay={0}
          hint="List what GoalKick really does: one short title and one honest sentence each."
          render={(f) => (
            <li key={f.title}>
              <strong>{f.title}</strong>
              <span>{f.text}</span>
            </li>
          )}
        />
        <Column
          title="Architecture"
          items={p.architecture}
          delay={120}
          hint="Describe the real structure, layer by layer (for example data, model, API, interface)."
          render={(a) => (
            <li key={a.title}>
              <strong>{a.title}</strong>
              <span>{a.text}</span>
            </li>
          )}
        />
        <Column
          title="Technical challenges"
          items={p.challenges}
          delay={240}
          hint="Add real problems you hit and what you did about them."
          render={(c) => (
            <li key={c.problem}>
              <strong>{c.problem}</strong>
              <span>{c.solution}</span>
            </li>
          )}
        />
      </div>

      <Reveal className={styles.note} role="note">
        <span className={styles.noteTag}>Data note</span>
        <div>
          <p>{p.simulatedDataNote}</p>
          {isPlaceholder(p.simulatedParts) ? (
            <Placeholder inline>
              {p.simulatedParts.replace(/^\[PLACEHOLDER:\s*|\]$/g, "")}
            </Placeholder>
          ) : (
            <p className={styles.noteDetail}>{p.simulatedParts}</p>
          )}
        </div>
      </Reveal>
      </div>
      </div>
    </section>
  );
}
import { useState } from "react";
