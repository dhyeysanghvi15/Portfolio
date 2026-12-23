"use client";

import { useLayoutEffect, useRef, useState } from "react";
import styles from "./Investigation.module.css";

// Two synthetic cases from aegis-cloud/web/public/snapshot.json.
// Deltas are the sum of daily costs less the baseline for Dec 7–20, 2026.
const cases = [
  {
    id: "AE-109",
    name: "Echo Ledger",
    region: "us-east-2",
    delta: "+$17,001.51",
    records: [
      ["05:56", "Config inventory", "The database moved to a larger tier outside the approved change window."],
      ["06:49", "Audit monitor", "A gap in audit log delivery overlaps the change."],
      ["09:10", "Business register", "Payment settlement depends on this database writer."]
    ],
    choices: [
      {
        label: "Reverse the capacity change",
        heading: "That could interrupt payments",
        reason: "The writer handles settlement. There’s no verified authorization record or failover test to support a rollback."
      },
      {
        label: "Reconstruct the audit trail",
        heading: "Investigate while payments continue",
        reason: "Restore log delivery and check the change against the settlement calendar. The gap leaves authorization unresolved. Keep the writer online while you verify it.",
        correct: true
      },
      {
        label: "Report a confirmed intrusion",
        heading: "The cause is still unknown",
        reason: "An unexpected change and missing logs warrant investigation. Neither establishes who made the change or why."
      }
    ]
  },
  {
    id: "AE-103",
    name: "Harbor Archive",
    region: "eu-west-1",
    delta: "+$47.89",
    records: [
      ["02:14", "CloudTrail", "A storage policy change expanded the list of readers."],
      ["03:07", "Data catalog", "The archive holds restricted financial records."],
      ["05:28", "Access review", "A reader outside the approved organization has access."]
    ],
    choices: [
      {
        label: "Monitor the next bill",
        heading: "The exposure is already visible",
        reason: "The review confirms an external reader can access restricted records. A small billing change gives no assurance that permissions are safe."
      },
      {
        label: "Report a confirmed download",
        heading: "A download is unproven",
        reason: "The records establish who can read the archive. To claim that someone downloaded a file, you would need evidence of an actual read or transfer."
      },
      {
        label: "Restrict the external reader",
        heading: "Contain the exposure",
        reason: "Remove the unapproved grant, preserve the policy history and review access logs. The grant establishes exposure. Whether anyone downloaded records remains unknown.",
        correct: true
      }
    ]
  }
];

function Timeline({ index }: { index: number }) {
  const item = cases[index];
  return (
    <div className={styles.timeline}>
      <h3>{item.name} <small>{item.region}</small></h3>
      <ol>
        {item.records.map(([time, source, detail]) => (
          <li key={source}>
            <time dateTime={`2026-12-07T${time}:00Z`}>{time}</time>
            <strong>{source}</strong>
            <p>{detail}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Investigation() {
  const [active, setActive] = useState(0);
  const [compare, setCompare] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>([null, null]);
  const casePicker = useRef<HTMLFieldSetElement>(null);
  const response = useRef<HTMLDivElement>(null);
  const nextFocus = useRef<"case" | "response" | null>(null);

  // Move focus in the same commit that replaces the active control. A queued
  // frame could steal focus after the visitor has already navigated onward.
  useLayoutEffect(() => {
    const target = nextFocus.current;
    nextFocus.current = null;
    if (target === "case") casePicker.current?.querySelector<HTMLInputElement>(":checked")?.focus();
    if (target === "response") response.current?.querySelector("h3")?.focus();
  }, [active, answers]);

  const current = cases[active];
  const other = 1 - active;
  const chosen = answers[active];
  const feedback = chosen === null ? null : current.choices[chosen];
  const solved = answers.map((answer, i) => answer !== null && !!cases[i].choices[answer].correct);
  const count = solved.filter(Boolean).length;

  function answer(value: number | null) {
    nextFocus.current = "response";
    setAnswers(previous => previous.map((entry, i) => i === active ? value : entry));
  }

  function advance() {
    nextFocus.current = "case";
    const next = count === cases.length ? 0 : other;
    if (count === cases.length) setAnswers([null, null]);
    setActive(next);
  }

  return (
    <section id="investigation" className={styles.investigation} aria-labelledby="investigation-heading">
      <span className="eyebrow">Security investigation · Simulation</span>
      <h2 id="investigation-heading">Which alert needs containment?</h2>
      <p>Both AWS alerts are rated critical. Compare the synthetic evidence and choose a response for each.</p>

      <div className={styles.exercise}>
        <div className={styles.summary}>
          <div className={styles.topline}>
            <span>Spend above forecast · Dec 7–20, 2026</span>
            <span role="status" className={styles.progress}>
              <span aria-hidden="true"><i data-done={count > 0} /><i data-done={count === 2} /></span>
              {count} of 2 resolved
            </span>
          </div>
          <fieldset ref={casePicker} className={styles.picker}>
            <legend className="sr-only">Select an AWS case to investigate</legend>
            {cases.map((item, i) => (
              <label key={item.id}>
                <input name="investigation-case" type="radio" checked={active === i}
                  onChange={() => { setActive(i); setCompare(false); }} />
                <span>
                  <small>{item.id} {solved[i] && "· Resolved"}</small>
                  <b>{item.name}</b>
                  <span>{item.delta}</span>
                </span>
              </label>
            ))}
          </fieldset>
        </div>

        <div className={styles.tools}>
          <span>Dec 7, 2026 · UTC</span>
          <button type="button" aria-pressed={compare} aria-controls="investigation-records"
            onClick={() => setCompare(!compare)}>
            <svg width="17" height="17" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <rect x="1.5" y="2.5" width="15" height="13" rx="2" />
              <path d="M9 3v12" />
            </svg>
            {compare ? "Return to response" : "Compare timelines"}
          </button>
        </div>
        <div className={styles.columns} id="investigation-records">
          <Timeline index={active} />
          {compare ? <Timeline index={other} /> : (
            <div className={styles.response} ref={response}>
              {feedback ? (
                <div data-correct={!!feedback.correct}>
                  <span className={styles.result}>{feedback.correct ? "Resolved" : "Review the evidence"}</span>
                  <h3 tabIndex={-1}>{feedback.heading}</h3>
                  <p>{feedback.reason}</p>
                  <button type="button" className={styles.action}
                    onClick={feedback.correct ? advance : () => answer(null)}>
                    {feedback.correct
                      ? count === cases.length ? "Replay investigation" : `Review ${cases[other].name}`
                      : "Try again"}
                  </button>
                </div>
              ) : (
                <>
                  <h3 tabIndex={-1}>What would you do first?</h3>
                  <div className={styles.choices}>
                    {current.choices.map((choice, i) => (
                      <button key={choice.label} type="button" onClick={() => answer(i)}>
                        {choice.label}
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor"
                          strokeWidth="1.5" aria-hidden="true">
                          <path d="M2 8h12m-5-5 5 5-5 5" />
                        </svg>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
