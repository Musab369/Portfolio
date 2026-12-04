import ExperimentCard from "../components/ExperimentCard.jsx";
import Placeholder from "../components/Placeholder.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { mlExperiments, PLACEHOLDER } from "../content/siteContent.js";

// Shown only while no real experiments have been added.
const TEMPLATE = {
  title: PLACEHOLDER("experiment name"),
  task: PLACEHOLDER("task type, e.g. classification, regression, clustering"),
  dataset: PLACEHOLDER("dataset name, where it came from, its size, and any cleaning you did"),
  approach: PLACEHOLDER("models and methods you tried, and how you split train and test data"),
  metrics: [
    { label: PLACEHOLDER("metric name"), value: PLACEHOLDER("your real result") },
    { label: PLACEHOLDER("second metric"), value: PLACEHOLDER("your real result") },
  ],
  lessons: [PLACEHOLDER("what worked, what failed, and what you would try next")],
  link: PLACEHOLDER("notebook or repo URL"),
};

export default function MLLab() {
  const hasReal = mlExperiments.length > 0;

  return (
    <section id="lab" className="section container" aria-labelledby="lab-title">
      <SectionHeading
        id="lab-title"
        index="02"
        eyebrow="AI/ML Lab"
        title="Experiments and what I learned"
        intro="Machine-learning experiments, written up with the dataset, the approach, the results and the lessons."
      />

      {hasReal ? (
        mlExperiments.map((exp, i) => <ExperimentCard key={exp.title} exp={exp} index={i + 1} />)
      ) : (
        <>
          <p style={{ marginBottom: "var(--space-3)" }}>
            <Placeholder inline>
              no experiments added yet. The card below is a template, add your real ones in
              siteContent.js
            </Placeholder>
          </p>
          <ExperimentCard exp={TEMPLATE} index={1} template />
        </>
      )}
    </section>
  );
}
