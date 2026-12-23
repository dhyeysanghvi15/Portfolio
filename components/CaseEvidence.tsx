import { decisions } from "@/data/decisions";
import { featured } from "@/data/featured";
import { profile } from "@/data/profile";
import { projectStatus, type ProjectName } from "@/lib/project-status";
import type { Repository } from "@/lib/github-projects";
import styles from "./CaseEvidence.module.css";

type StudyProps = { slug: ProjectName };
const dateFormat = new Intl.DateTimeFormat("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });

export function CaseIntro({ slug, repo }: StudyProps & { repo?: Repository }) {
  const project = profile.projects.find(item => item.slug === slug)!;
  const study = featured[slug];
  return (
    <header className={styles.intro}>
      <p className="eyebrow">{study.field}</p>
      <h1>{project.title}</h1>
      <dl className={styles.brief}>
        {[
          ["The problem", study.problem],
          ["What I built", study.built],
          ["Test result", study.outcome]
        ].map(([label, text]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
      <div className={styles.actions}>
        {slug === "aegis-cloud" && <a className="button-primary" href="#investigation">Investigate two alerts <span aria-hidden="true">→</span></a>}
        {repo?.homepage && <a className={slug === "aegis-cloud" ? "button-secondary" : "button-primary"}
          href={repo.homepage} target="_blank" rel="noopener noreferrer">Live demo</a>}
        {repo && <a className="button-secondary" href={repo.url} target="_blank" rel="noopener noreferrer">View on GitHub</a>}
      </div>
      <nav className={styles.shortcuts} aria-label="In this case study">
        <a href="#results">Test results</a>
        <a href="#decisions">Engineering decisions</a>
        <a href="#architecture">Architecture</a>
        <a href="#walkthrough">20-second video</a>
      </nav>
    </header>
  );
}

export async function ProjectResults({ slug }: StudyProps) {
  const { run, revision, metrics, context } = featured[slug];
  const base = profile.contact.github + "/" + slug;
  const runURL = base + "/actions/runs/" + run;
  const activity = await projectStatus(slug);
  return (
    <section id="results" aria-labelledby="results-label" className={styles.results}>
      <div className={styles.heading}>
        <h2 id="results-label">Test results</h2>
        <a href={runURL} className="text-link">Verification run · {revision.slice(0, 7)} <span aria-hidden="true">→</span></a>
      </div>
      <dl className={styles.measurements}>
        {metrics.map(metric => (
          <div key={metric.label}>
            <dt>{metric.label}</dt>
            <dd>
              <a href={metric.source.startsWith("job/") ? runURL + "/" + metric.source : base + "/blob/" + revision + "/" + metric.source}>
                {metric.value}<span className="sr-only"> — evidence for {metric.label}</span>
                <svg width="14" height="14" aria-hidden="true" viewBox="0 0 16 16" fill="none">
                  <path d="M3.5 12.5 12.5 3.5M4 3.5h8.5V12" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </a>
            </dd>
          </div>
        ))}
      </dl>
      <p className={styles.scope}>{context}</p>
      <ul className={styles.activity} aria-label="Recent GitHub activity">
        {activity.map(({ label, date, href, status }) => (
          <li key={label}>
            <a href={href}>
              <span>{label}</span>
              <span>{status && <b data-status={status}>{status}</b>}
                <time dateTime={date}>{dateFormat.format(new Date(date))}</time>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Decisions({ slug }: StudyProps) {
  return (
    <section id="decisions" aria-labelledby="decisions-title" className={styles.decisions}>
      <h2 id="decisions-title">Engineering decisions</h2>
      {decisions[slug].map(({ question, choice, tradeoff, source }, index) => (
        <details key={question} open={index === 0}>
          <summary>
            <span>{question}</span>
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true" stroke="currentColor" strokeWidth="1.7">
              <path d="M4 11h14" /><path d="M11 4v14" />
            </svg>
          </summary>
          <div>
            <p>{choice}</p>
            <p>{tradeoff}</p>
            <a className="text-link" href={source}>Read the {slug === "gatehouse-mcp" ? "design notes" : "technical notes"} on GitHub <span aria-hidden="true">→</span></a>
          </div>
        </details>
      ))}
    </section>
  );
}
