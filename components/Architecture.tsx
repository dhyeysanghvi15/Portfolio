import { Fragment } from "react";
import { profile } from "@/data/profile";
import styles from "./Architecture.module.css";

const icons = {
  stream: <path d="M3 5h12m-3-3 3 3-3 3M3 12h18m-3-3 3 3-3 3M3 19h12m-3-3 3 3-3 3" />,
  ledger: <><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0" /></>,
  model: <path d="M3 3v18h18M7 16l4-6 4 3 5-8m-5 0h5v5" />,
  review: <path d="M12 2 3 6v5c0 5 4 9 9 11 5-2 9-6 9-11V6L12 2Zm-4 9 3 3 5-5" />,
  split: <path d="M3 12h4c5 0 3-7 8-7h6m-3-3 3 3-3 3M7 12c5 0 3 7 8 7h6m-3-3 3 3-3 3" />,
  check: <><circle cx="10" cy="10" r="7.5" /><path d="m16 16 5 5M6.5 10l2.5 2.5L14 8" /></>,
  client: <><rect x="2" y="4" width="20" height="16" rx="3" /><path d="m6 9 3 3-3 3m6-1h5" /></>,
  person: <><circle cx="9" cy="7" r="4" /><path d="M2 21v-2c0-4 4-5 7-5l3 .25m2 2.75 2.5 2.5L22 14" /></>
};

type Stage = {
  name: string;
  service: string;
  icon: keyof typeof icons;
  role: string;
  question: string;
  answer: string;
};

// These are the local system designs. The public browser demos use synthetic data.
const designs: Record<string, { title: string; source: string; stages: Stage[] }> = {
  "aegis-cloud": {
    title: "From a cloud charge to a review",
    source: "#how-it-works",
    stages: [
      {
        name: "Collect", service: "Go + Kafka", icon: "stream",
        role: "A Go collector sends simulated hourly charges to Kafka. Each delivery has a position in the stream and an ID for the underlying charge.",
        question: "Why keep two IDs?",
        answer: "A retry can arrive at a new position. Its event ID lets the ledger recognize a charge it has already counted."
      },
      {
        name: "Reconcile", service: "PostgreSQL", icon: "ledger",
        role: "A Python worker records receipts and unique charges in PostgreSQL. ClickHouse independently computes the totals from the raw data.",
        question: "What if the worker crashes?",
        answer: "Kafka can redeliver a batch after the database commits. In the restart test, the worker recovered without double billing."
      },
      {
        name: "Plan", service: "Python", icon: "model",
        role: "The planner combines cost forecasts, access changes and demand data. It selects actions within the budget and available engineering time.",
        question: "Why look beyond spend?",
        answer: "A new reader gained access to restricted data at Harbor Archive. Just $47.89 in extra spend would make this easy to miss."
      },
      {
        name: "Review", service: "FastAPI + OPA", icon: "review",
        role: "FastAPI uses Open Policy Agent to check who can vote on a proposed change. PostgreSQL records the votes and audit history.",
        question: "What if the evidence changes?",
        answer: "A proposal is tied to a specific snapshot. New evidence invalidates the pending proposal so reviewers can reassess it."
      }
    ]
  },
  "relay-telemetry": {
    title: "Following an audit event through a replay",
    source: "#how-delivery-works",
    stages: [
      {
        name: "Publish", service: "Go + Kafka", icon: "stream",
        role: "A Go publisher sends test events across three Kafka partitions. A separate manifest lists each expected ID and its destination.",
        question: "Why save a manifest?",
        answer: "A duplicate can hide a missing event in the row count. The manifest lets the verifier identify the exact gap."
      },
      {
        name: "Route", service: "Go consumer", icon: "split",
        role: "The consumer checks each event and splits the batch into valid and rejected records. It holds the offsets until both writes succeed.",
        question: "What if one write fails?",
        answer: "The worker retries the batch up to four times, then stops before advancing the offset. A restart can replay it."
      },
      {
        name: "Store", service: "ClickHouse", icon: "ledger",
        role: "ClickHouse keeps valid events and quarantined records in separate tables so a rejected event still has an audit trail.",
        question: "Can duplicate rows appear?",
        answer: "Yes. Storage merges happen in the background. The verifier uses FINAL to read one logical record per ID during a replay."
      },
      {
        name: "Verify", service: "ID verifier", icon: "check",
        role: "The verifier compares IDs across both tables with the source manifest. It checks that every event reached its intended destination.",
        question: "What survived the outage?",
        answer: "The two-pass local test produced 22,000 deliveries. All 10,000 expected IDs reconciled, including 100 in quarantine."
      }
    ]
  },
  "gatehouse-mcp": {
    title: "How a $125 credit gets authorized",
    source: "#where-the-checks-run",
    stages: [
      {
        name: "Request", service: "MCP client", icon: "client",
        role: "The agent calls a support tool with a request ID, case number and credit amount. The FastAPI gateway authenticates the caller.",
        question: "What if the reply is lost?",
        answer: "The same agent can retry the original request with its ID. The gateway returns the saved result without issuing another credit."
      },
      {
        name: "Evaluate", service: "FastAPI + OPA", icon: "review",
        role: "Open Policy Agent checks the caller, tenant, amount and available balance. A $125 credit exceeds the $50 automatic limit.",
        question: "What if policy is offline?",
        answer: "The gateway blocks the action. Even a normally permitted $25 credit cannot change the balance until policy checks resume."
      },
      {
        name: "Approve", service: "Human reviewer", icon: "person",
        role: "A separate reviewer has five minutes to approve or reject the exact request. The case remains available for other work during review.",
        question: "What if someone edits the case?",
        answer: "A competing $1 credit changes the case version. The original approval becomes stale even if enough money remains."
      },
      {
        name: "Commit", service: "PostgreSQL", icon: "ledger",
        role: "The gateway locks the case and checks its version, deadline and policy again. One transaction records the credit, balance, result and audit events.",
        question: "What is the tradeoff?",
        answer: "Competing requests see a consistent balance. A slow policy check also makes other operations on that case wait longer."
      }
    ]
  }
};

export function Architecture({ slug }: { slug: string }) {
  const design = designs[slug];
  if (!design) return null;
  return (
    <section className={styles.architecture} id="architecture" aria-labelledby="architecture-title">
      <span className="eyebrow">System architecture</span>
      <h2 id="architecture-title">{design.title}</h2>
      <fieldset>
        <legend className={styles.hint}>Select a component to explore its role and failure modes.</legend>
        <div className={styles.diagram}>
          {design.stages.map(({ name, service, icon, role, question, answer }, i) => {
            const id = `${slug}-stage-${i}`;
            return (
              <Fragment key={name}>
                <input type="radio" name={`${slug}-architecture`} id={id} defaultChecked={i === 0}
                  aria-controls={id + "-detail"} aria-describedby={id + "-detail"} />
                <label htmlFor={id}>
                  <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {icons[icon]}
                  </svg>
                  <span>{name}</span>
                  <small>{service}</small>
                </label>
                <div className={styles.detail} id={id + "-detail"}>
                  <p><strong>{service}</strong>{role}</p>
                  <p><strong>{question}</strong>{answer}</p>
                </div>
              </Fragment>
            );
          })}
        </div>
      </fieldset>
      <a className="text-link" href={`${profile.contact.github}/${slug}${design.source}`}
        target="_blank" rel="noopener noreferrer">
        Full architecture on GitHub{" "}
        <svg aria-hidden="true" className="inline-block" width="13" height="13" viewBox="0 0 16 16" fill="none">
          <path d="M3.5 12.5 12.5 3.5M4 3.5h8.5V12" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </a>
    </section>
  );
}
