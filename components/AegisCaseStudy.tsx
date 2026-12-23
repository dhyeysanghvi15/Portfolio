import { Architecture } from "./Architecture";
import { ProjectVideo } from "./ProjectVideo";
import Link from "next/link";
import { aegis } from "@/data/profile";
import type { Repository } from "@/lib/github-projects";
import styles from "./AegisCaseStudy.module.css";

// Frozen examples from the demo snapshot. All monetary amounts are integer cents.
const workloads = [
  {
    name: "Atlas Inference", cloud: "AWS", demand: 125656, rate: 7146293,
    decision: "Contain", reason: "Unit cost rose 145.91%. An unapproved role change preceded a GPU deployment with no recorded owner."
  },
  {
    name: "Beacon Checkout", cloud: "Azure", demand: 2651286, rate: -337584,
    decision: "Monitor", reason: "An approved campaign brought in more paid orders. The cost per order fell 6.03%."
  }
];

const plan = [
  ["Isolate the unowned GPU pool", 1220000, 5],
  ["Restrict archive access", 790000, 3],
  ["Restore private routing", 880000, 4],
  ["Reduce the retry budget", 180000, 1],
  ["Restore tiered routing", 1170000, 5],
  ["Close emergency access", 410000, 2]
] as const;

const usd = (cents: number, signed = false, digits = 2) =>
  (cents / 100).toLocaleString("en-US", {
    style: "currency", currency: "USD", minimumFractionDigits: digits, maximumFractionDigits: digits,
    signDisplay: signed ? "always" : "auto"
  });

function Contribution({ label, cents }: { label: string; cents: number }) {
  // Shared domain from −$5k to +$75k, with the zero tick 6.25% from the left.
  return (
    <div className={styles.measure}>
      <dt>{label}</dt>
      <dd>{usd(cents, true)}</dd>
      <dd aria-hidden="true" className={styles.track}>
        <span style={{ left: (500000 + Math.min(0, cents)) / 80000 + "%", width: Math.abs(cents) / 80000 + "%" }} />
      </dd>
    </div>
  );
}

export function AegisCaseStudy({ repo }: { repo?: Repository }) {
  const implementation = plan.reduce((total, [, price]) => total + price, 0);
  const days = plan.reduce((total, [, , effort]) => total + effort, 0);
  const savings = 24890891, exposure = 32007680, disruption = 1350000;
  return (
    <main id="content" className={`page-shell ${styles.study}`}>
      <Link href="/projects" className="text-link inline-flex items-center gap-2">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M14 8H2M7 3 2 8l5 5" stroke="currentColor" strokeWidth="1.6" />
        </svg>
        All projects
      </Link>
      <header className={styles.hero}>
        <p className="eyebrow">Cloud security &amp; FinOps · Synthetic data</p>
        <h1>Aegis</h1>
        <p>{aegis.problem} I built Aegis to help an analyst decide which changes warrant intervention.</p>
        {repo && <div className="button-row">
          <a className="button-primary" href={repo.homepage ?? aegis.demo} target="_blank" rel="noopener noreferrer">Live demo</a>
          <a className="button-secondary" href={repo.url} target="_blank" rel="noopener noreferrer">View on GitHub</a>
        </div>}
      </header>

      <ProjectVideo slug={aegis.slug} />
      <Architecture slug={aegis.slug} />

      <figure className={styles.chart}>
        <figcaption>
          <h2>What drove the extra spend?</h2>
          <p>14-day change from forecast · Dec 7–20, 2026 · USD</p>
        </figcaption>
        <div className={styles.pair}>
          {workloads.map(w => (
            <div key={w.name}>
              <h3>{w.name} <small>{w.cloud}</small></h3>
              <p className={styles.delta}>{usd(w.demand + w.rate, true)}</p>
              <dl>
                <Contribution label="Demand" cents={w.demand} />
                <Contribution label="Unit cost" cents={w.rate} />
              </dl>
              <p><strong>{w.decision}.</strong> {w.reason}</p>
            </div>
          ))}
        </div>
      </figure>

      <div className={styles.explanation}>
        <p>{aegis.approach}</p>
        <p><strong>What a cost alert would miss.</strong> Harbor Archive ran just $47.89 over forecast.
          A new external reader still warranted an access review. The grant alone couldn’t establish that anyone downloaded data.</p>
      </div>

      <section className={styles.section}>
        <p className="eyebrow">30-day projection</p>
        <h2>Which fixes fit the budget?</h2>
        <div className={styles.pair}>
          <div>
            <p>I used dynamic programming to choose at most one eligible fix per workload.
              With $60,000 available, the default plan selected {plan.length} fixes for {usd(implementation, false, 0)} and used all {days} engineering days.</p>
            <details className={styles.details}>
              <summary>Review the six fixes</summary>
              <table>
                <thead><tr><th scope="col">Action</th><th scope="col">Cost</th><th scope="col">Days</th></tr></thead>
                <tbody>{plan.map(([action, price, effort]) =>
                  <tr key={action}><th scope="row">{action}</th><td>{usd(price, false, 0)}</td><td>{effort}</td></tr>
                )}</tbody>
              </table>
            </details>
          </div>
          <div>
            <dl className={styles.value}>
              <div><dt>Cloud savings</dt><dd>{usd(savings, true)}</dd></div>
              <div><dt>Avoided exposure</dt><dd>{usd(exposure, true)}</dd></div>
              <div><dt>Implementation</dt><dd>{usd(-implementation)}</dd></div>
              <div><dt>Disruption</dt><dd>{usd(-disruption)}</dd></div>
              <div><dt>Estimated net value</dt><dd>{usd(savings + exposure - implementation - disruption)}</dd></div>
            </dl>
            <p className={styles.note}>This estimate includes modeled risk reduction. No real savings were measured.</p>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <p className="eyebrow">Validation &amp; limits</p>
        <h2>Checking the numbers before acting</h2>
        <p>Of 35,244 deliveries, 540 were retries and 144 failed validation. {aegis.results}</p>
        <p>{aegis.security} The public demo simulates decisions without changing cloud resources.</p>
        <p><strong>Proposed pilot.</strong> {aegis.next}</p>
        <div className="tag-row">{aegis.stack.map(s => <span key={s}>{s}</span>)}</div>
      </section>
    </main>
  );
}
