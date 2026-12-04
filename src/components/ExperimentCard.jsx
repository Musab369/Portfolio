import Button from "./Button.jsx";
import Placeholder from "./Placeholder.jsx";
import Reveal from "./Reveal.jsx";
import { isPlaceholder } from "../content/siteContent.js";
import styles from "./ExperimentCard.module.css";

const clean = (v) => v.replace(/^\[PLACEHOLDER:\s*|\]$/g, "");

// Renders real text, or a visibly marked placeholder if the value is still a placeholder.
function Val({ v }) {
  return isPlaceholder(v) ? <Placeholder inline>{clean(v)}</Placeholder> : <>{v}</>;
}

export default function ExperimentCard({ exp, index, template = false }) {
  const titleId = `experiment-${index}`;
  const metrics = exp.metrics ?? [];
  const lessons = exp.lessons ?? [];

  return (
    <Reveal
      as="article"
      aria-labelledby={titleId}
      className={`${styles.card} ${template ? styles.template : ""}`}
    >
      <header className={styles.head}>
        <p className={styles.meta}>
          <span className={styles.index}>{String(index).padStart(2, "0")}</span>
          {template && <span className={styles.badge}>Template</span>}
        </p>
        <h3 id={titleId} className={styles.title}>
          <Val v={exp.title} />
        </h3>
        {exp.task && (
          <p className={styles.task}>
            <Val v={exp.task} />
          </p>
        )}
      </header>

      <div className={styles.body}>
        <dl className={styles.facts}>
          <div>
            <dt>Dataset</dt>
            <dd>
              <Val v={exp.dataset} />
            </dd>
          </div>
          <div>
            <dt>Approach</dt>
            <dd>
              <Val v={exp.approach} />
            </dd>
          </div>
        </dl>

        {metrics.length > 0 && (
          <ul className={styles.metrics} aria-label="Metrics">
            {metrics.map((m, i) => (
              <li key={i}>
                <span className={styles.value}>
                  <Val v={m.value} />
                </span>
                <span className={styles.label}>
                  <Val v={m.label} />
                </span>
              </li>
            ))}
          </ul>
        )}

        {lessons.length > 0 && (
          <div>
            <h4 className={styles.sub}>Lessons learned</h4>
            <ul className={styles.lessons}>
              {lessons.map((l, i) => (
                <li key={i}>
                  <Val v={l} />
                </li>
              ))}
            </ul>
          </div>
        )}

        {exp.link && (
          <div>
            {isPlaceholder(exp.link) ? (
              <Placeholder inline>{clean(exp.link)}</Placeholder>
            ) : (
              <Button href={exp.link} variant="ghost">
                View notebook or code
              </Button>
            )}
          </div>
        )}
      </div>
    </Reveal>
  );
}
