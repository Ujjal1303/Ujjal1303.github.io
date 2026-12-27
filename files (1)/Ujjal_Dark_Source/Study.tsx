import { useState } from "react";
import { motion } from "framer-motion";
import { ScanEye, Maximize2 } from "lucide-react";
import { email } from "./data";

type Series = {
  title: string;
  description: string;
  names: string[];
  metrics: Record<string, number[]>;
  source: string;
};
const studies: Series[] = [
  {
    title: "Grouped accuracy",
    description:
      "The primary audit kept each participant’s eyes together in nested cross-validation. All three models tied on pooled out-of-fold (OOF) classification accuracy. Fold means and standard deviations describe variation across folds.",
    names: ["Random Forest", "UV1", "HybridUV2"],
    metrics: {
      "Pooled accuracy (%)": [91.75, 91.75, 91.75],
      "Fold mean (%)": [91.77, 91.76, 91.75],
      "Fold SD (pp)": [3.28, 3.06, 3.32],
    },
    source: "Slides 26 & 34",
  },
  {
    title: "Grouped regression",
    description:
      "In the separate pooled 5 × 5 grouped cross-validation comparison, HybridUV2 (pseudo) had the lowest mean absolute error. This experiment estimates spherical power in dioptres.",
    names: ["HybridUV2 (pseudo)", "Random Forest", "XGBoost"],
    metrics: { "MAE (D)": [0.292, 0.34, 0.352], "R²": [0.827, 0.792, 0.781] },
    source: "Slide 25",
  },
  {
    title: "UV1 held-out",
    description:
      "The UV1 comparison used five repeated grouped held-out runs. Random Forest led on each reported metric. This is a separate protocol from the primary audit.",
    names: ["Random Forest", "XGBoost", "UV1", "Ridge"],
    metrics: {
      "MAE (D)": [0.311, 0.343, 0.378, 0.756],
      "R²": [0.803, 0.774, 0.778, 0.569],
      "Accuracy (%)": [94.8, 94.4, 94.1, 85.5],
      F1: [0.948, 0.943, 0.941, 0.845],
      AUC: [0.968, 0.961, 0.964, 0.921],
    },
    source: "Slides 17 & 24",
  },
  {
    title: "Fixed split",
    description:
      "Supplementary internal comparison. The deck lists 129 samples on slide 14 and 192 on slides 22, 27 and 32. The split size needs reconciliation. The perfect AUC in this run needs independent confirmation.",
    names: ["UV1", "HybridUV2 (pseudo)"],
    metrics: {
      "MAE (D)": [0.391, 0.308],
      "R²": [0.758, 0.805],
      "Accuracy (%)": [95.7, 97.1],
      "Weighted F1": [0.956, 0.971],
      AUC: [0.976, 1],
      Coverage90: [0.899, 0.913],
    },
    source: "Slides 26–27",
  },
];
function Results() {
  const [i, choose] = useState(0),
    [key, change] = useState("Pooled accuracy (%)");
  const study = studies[i],
    values = study.metrics[key],
    percentage = key.includes("%");
  const max = percentage
    ? 100
    : key === "MAE (D)"
      ? Math.ceil(Math.max(...values) * 10) / 10
      : key.includes("SD")
        ? 4
        : 1;
  return (
    <section id="results" className="section">
      <div className="kicker">Internal validation</div>
      <h2>What the models achieved</h2>
      <p>
        We asked two questions. How closely could each model estimate sphere?
        How often did it classify myopia correctly at our threshold of −0.50 D
        or lower?
      </p>
      <div className="chart panel">
        <div className="filters">
          {studies.map((s, n) => (
            <button
              key={s.title}
              aria-pressed={n === i}
              onClick={() => {
                choose(n);
                change(Object.keys(s.metrics)[0]);
              }}
            >
              {s.title}
            </button>
          ))}
        </div>
        <div className="chartBody">
          <div>
            <small>{study.source}</small>
            <p>{study.description}</p>
            <label>
              Metric{" "}
              <select value={key} onChange={(e) => change(e.target.value)}>
                {Object.keys(study.metrics).map((k) => (
                  <option key={k}>{k}</option>
                ))}
              </select>
            </label>
          </div>
          <div aria-live="polite" className="bars" key={key + i}>
            <b>{key}</b>
            {values.map((n, j) => (
              <div key={j}>
                <div className="flex justify-between gap-3">
                  <span>{study.names[j]}</span>
                  <b>
                    {n.toFixed(percentage || key.includes("SD") ? 2 : 3)}
                    {percentage ? "%" : ""}
                  </b>
                </div>
                <div className="track">
                  <motion.div
                    initial={false}
                    animate={{ width: (n / max) * 100 + "%" }}
                  />
                </div>
              </div>
            ))}
            <small>
              Scale 0–{max} ·{" "}
              {key.includes("MAE")
                ? "Lower error is better"
                : key.includes("SD")
                  ? "Spread in percentage points"
                  : key === "Coverage90"
                    ? "Target coverage 0.90"
                    : "Higher is better"}
            </small>
          </div>
        </div>
      </div>
      <h3>Did adding the other eye help?</h3>
      <p>
        HybridUV2 performed better on the supplementary fixed split. Archived
        Phase 3 runs gave mixed results, and the audited classifiers tied at
        91.75%. Without a verified paired test or external validation, the
        evidence does not establish a consistent advantage.
      </p>
      <details>
        <summary>Baseline comparisons and metric definitions</summary>
        <p>
          Slide 23 reports regression MAE and R² of 0.688 D and 0.585 for linear
          regression, 0.359 D and 0.765 for Random Forest, 0.417 D and 0.661 for
          XGBoost, and 0.457 D and 0.741 for a neural network. The calibrated
          XGBoost classifier reached 97.1% accuracy and 0.971 F1. Its
          fixed-split AUC was 0.973.
        </p>
        <p>
          MAE measures the average absolute difference from the reference
          sphere. R² measures variance explained. F1 combines precision and
          recall, AUC measures class discrimination, and Coverage90 is the
          proportion of references inside a nominal 90% prediction interval.
        </p>
      </details>
    </section>
  );
}
const visuals = [
  [
    "17",
    "Browser interface",
    "The original browser screenshot shows participant settings, screen calibration and eye selection. The phone frame shows a cropped detail of this same capture.",
  ],
  [
    "5",
    "Test workflow",
    "The eight-step illustration from the defence covers calibration, response logging, the clarity check and CSV export.",
  ],
  [
    "4",
    "Architecture",
    "Six layers connect acquisition, data management, preprocessing, machine learning, evaluation and software integration.",
  ],
  [
    "10",
    "UV1 pipeline",
    "Three views of the same eye feed nine experts. Their predictions are fused before estimation and classification.",
  ],
  [
    "11",
    "HybridUV2 pipeline",
    "Five first-level learners feed out-of-fold predictions into a Ridge meta-learner.",
  ],
];
export function Device() {
  return (
    <div className="devices" aria-hidden="true">
      <div className="laptop">
        <img src="/image17.png" alt="" />
      </div>
      <div className="phone">
        <img src="/image17.png" alt="" />
      </div>
    </div>
  );
}
function Visuals() {
  const [index, show] = useState(0);
  const [id, title, caption] = visuals[index];
  return (
    <section id="interface" className="section">
      <div className="kicker">Software & architecture</div>
      <h2>Inside the prototype</h2>
      <p>
        We built a mobile-friendly browser workflow with HTML, CSS and
        JavaScript. A Flask staging API checks inputs and returns an estimated
        sphere, a project-defined myopia class, a prediction interval and
        warnings.
      </p>
      <div className="filters">
        {visuals.map(([id, t], n) => (
          <button key={id} aria-pressed={index === n} onClick={() => show(n)}>
            {t}
          </button>
        ))}
      </div>
      <figure className="panel">
        <a
          className="figure"
          href={"/image" + id + ".png"}
          target="_blank"
          rel="noreferrer"
          aria-label={"Open full-size " + title}
        >
          {index === 0 ? (
            <Device />
          ) : (
            <img src={"/image" + id + ".png"} alt={title} />
          )}
          <Maximize2 />
        </a>
        <figcaption aria-live="polite">{caption}</figcaption>
      </figure>
      <details>
        <summary>Staging and software tests</summary>
        <p>
          The controlled run accepted 2,782 predictions, rejected 118 inputs and
          skipped 10, with no execution errors. The team reported 28 adapter
          tests, 15 API tests and 13 security tests passed. The audit still
          identified security gaps. These checks assess software behaviour only.
        </p>
      </details>
    </section>
  );
}
export default function Study() {
  return (
    <main id="home" className="study">
      <div className="wrap">
        <section className="caseTop">
          <div className="caseIllustration" aria-hidden="true" />
          <a href="/#projects">All projects</a>
          <div className="kicker">
            <ScanEye /> Preliminary research prototype
          </div>
          <h1>
            VisionScreen <span>Pro</span>
          </h1>
          <p>
            Can the way someone reads letters on a phone help estimate the
            spherical power of each eye?
          </p>
          <div className="byline">
            Ujjal Vowmick & Prokrity Banarjee · Supervised by Dr. Abdus Sattar
            <br />
            BSc final defence · CSE, Daffodil International University
          </div>
          <div className="actions">
            <a className="btn" href="#results">
              Explore results
            </a>
            <a className="btn outline" href="#interface">
              View interface
            </a>
          </div>
        </section>
        <div className="researchStats">
          <div>
            <b>958</b>Raw CSV files
          </div>
          <div>
            <b>15 / 31</b>UV1 / HybridUV2 features
          </div>
          <a href="#results">
            <b>91.75%</b>Pooled accuracy · all three classifiers
          </a>
        </div>
        <div className="panel notice">
          <strong>Research use only.</strong> The system has no independent
          clinical validation and cannot provide a prescription, diagnose
          disease or replace an eye examination.
        </div>
        <section className="section" id="protocol">
          <div className="kicker">Research problem</div>
          <h2>Beyond a reading score</h2>
          <p>
            A letter chart measures visual acuity. Estimating refractive power
            is a different problem. We studied whether the smallest readable
            letters, errors and response times at two distances could help
            estimate spectacle sphere using an ordinary screen.
          </p>
          <div className="split">
            <article className="panel">
              <h3>One eye at a time</h3>
              <p>
                We calibrated the screen with a 50 mm reference bar.
                Participants read five letters at each of five sizes at 40 cm
                and about 80 cm. Three correct answers passed a size. The
                operator logged correctness, clarity and timing for each eye.
              </p>
            </article>
            <article className="panel">
              <h3>958 source files</h3>
              <p>
                The inventory contained 479 right-eye CSV files, 478 left-eye
                files and one unresolved file. Files can repeat a participant.
                We matched IDs, eye sides and reference spheres, then built
                separate regression and classification datasets.
              </p>
            </article>
          </div>
        </section>
        <Visuals />
        <section className="section">
          <div className="kicker">Research methodology</div>
          <h2>One eye or both?</h2>
          <p>
            We kept both eyes of each participant together across splits. Median
            imputation, clipping and scaling were fitted on training data only.
            The UV models were fitted from scratch within each training split.
          </p>
          <div className="split">
            <article className="panel">
              <small>15 features</small>
              <h3>UV1</h3>
              <p>
                Four near and four relative-far measurements describe minimum
                font size, accuracy, response time and latency slope. Three
                age-derived features and four near–far differences complete the
                inputs.
              </p>
              <p>
                Ridge, ExtraTrees and XGBoost process near, far and full views.
                Non-negative linear fusion combines nine predictions.
              </p>
            </article>
            <article className="panel">
              <small>31 features</small>
              <h3>HybridUV2</h3>
              <p>
                Eight matched fellow-eye measurements and eight differences
                between eyes extend UV1. The model never uses the other eye’s
                reference label. Missing fellow-eye context prevents this
                prediction.
              </p>
              <p>
                Ridge, ExtraTrees, XGBoost, Random Forest and CatBoost supply
                predictions for a second-stage Ridge model.
              </p>
            </article>
          </div>
          <details>
            <summary>Additional project methods</summary>
            <p>
              My earlier project work in Python also explored CTGAN for
              synthetic tabular data and SHAP for interpreting estimates. The
              results below follow the final-defence protocols. They do not
              isolate any effect of CTGAN or SHAP.
            </p>
          </details>
        </section>
        <Results />
        <section className="section">
          <div className="kicker">Research boundaries</div>
          <h2>What remains to test</h2>
          <div className="split">
            <article>
              <h3>Limitations</h3>
              <p>
                The small cohort used available spectacle prescriptions as
                reference values. Professional cycloplegic refraction was
                unavailable. Some targets were missing or unusable. Screen
                calibration, distance and operator timing varied. The system
                estimates sphere only and does not assess cylinder, axis,
                astigmatism or eye disease.
              </p>
            </article>
            <article>
              <h3>Future development</h3>
              <p>
                Next steps include reconciling data counts, recruiting a more
                diverse independent cohort, improving cross-device calibration,
                evaluating hyperopia and validating uncertainty estimates.
                Prospective studies need ethics approval and professional
                reference measurements. Authentication, TLS, privacy and backup
                controls need strengthening before deployment.
              </p>
            </article>
          </div>
          <small>
            Source · VisionScreen BSc final-defence presentation, slides 3–7,
            11–17 and 20–34.
          </small>
          <div className="actions">
            <a
              className="btn"
              href={"mailto:" + email + "?subject=VisionScreen%20Pro"}
            >
              Discuss VisionScreen Pro
            </a>
            <a className="btn outline" href="/#projects">
              All projects
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
