import { projectNotes } from "@/data/project-notes";
import { PipelineGraphic, CreditGraphic, PostureGraphic, CaseGraphic } from "./ProjectGraphics";
import { VideoLink } from "./ProjectVideo";
import Link from "next/link";
import { aegis } from "@/data/profile";
import { getProjects, owner, relay, type Project } from "@/lib/projects";
import styles from "./ProjectCard.module.css";

function ExternalIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3.5 12.5 12.5 3.5M4 3.5h8.5V12" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function ProjectLinks({ project }: { project: Project }) {
  const { slug, repo, title } = project;
  const siteLink = repo?.name === "Portfolio" || repo?.name === owner;
  return (
    <div className={styles.actions}>
      {slug === aegis.slug && <Link href="/projects/aegis-cloud#investigation">Investigate alerts <span aria-hidden="true">→</span></Link>}
      {slug && <Link href={`/projects/${slug}`} aria-label={`Read the ${title} case study`}>Case study →</Link>}
      {repo?.homepage && <a href={repo.homepage} target="_blank" rel="noopener noreferrer"
        aria-label={`${siteLink ? "Live site" : "Live demo"} for ${title}`}>{siteLink ? "Live site" : "Live demo"} <ExternalIcon /></a>}
      {repo && <a href={repo.url} target="_blank" rel="noopener noreferrer"
        aria-label={`${repo.name.toLowerCase() === "portfolio" ? "Site source on GitHub" : "GitHub"} for ${title}`}>{repo.name.toLowerCase() === "portfolio" ? "Site source" : "GitHub"} <ExternalIcon /></a>}
    </div>
  );
}

// Dec 7–20, 2026 from Aegis web/public/snapshot.json. Each pair holds
// the daily baseline and observed spend across all 12 workloads in USD cents.
const cloudSpend = [
  [2140060, 3831294], [2286938, 4091530], [2245193, 4000828],
  [2352745, 4211624], [2414709, 4342510], [1851644, 3293853],
  [1853305, 3292764], [2147849, 3853162], [2294727, 4115762],
  [2252982, 4038436], [2360533, 4240899], [2422498, 4372916],
  [1859431, 3308602], [1861096, 3310517]
] as const;

function AegisArtwork() {
  const baseline = cloudSpend.reduce((sum, day) => sum + day[0], 0);
  const total = cloudSpend.reduce((sum, day) => sum + day[1], 0);
  const money = (cents: number) => (cents / 100).toLocaleString("en-US", {
    style: "currency", currency: "USD", maximumFractionDigits: 0
  });
  const height = (cents: number) => 114 * cents / 4500000;

  return (
    <figure className={styles.art}>
      <figcaption>Simulated cloud spend · Dec 7–20</figcaption>
      <div className={styles.total}>
        <strong>{money(total)}</strong>
        <span>+{Math.round((total / baseline - 1) * 100)}% vs baseline</span>
      </div>
      <svg viewBox="0 0 336 122" fill="none" role="img"
        aria-label="Daily spend exceeded the baseline on all 14 days, peaking on December 18.">
        {[8, 44, 80, 116].map(y =>
          <path key={y} d={`M0 ${y}H336`} stroke="#93cec5" strokeOpacity=".2" strokeDasharray="3 4" />
        )}
        {cloudSpend.map(([expected, actual], i) => (
          <g key={i} transform={`translate(${i * 24 + 4} 116)`}>
            <rect y={-height(expected)} width="16" height={height(expected)} rx="2" fill="#79d6c5"/>
            <rect y={-height(actual)} width="16" height={height(actual - expected) - 2} rx="2" fill="#f5b576"/>
          </g>
        ))}
      </svg>
      <div className={styles.legend}>
        <span>Baseline <b>{money(baseline)}</b></span>
        <span>Extra spend <b>{money(total - baseline)}</b></span>
      </div>
    </figure>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const featured = project.repo?.name === aegis.slug;
  const { repo, slug, title, summary, stack } = project;
  const note = repo && projectNotes[repo.name];
  return (
    <article className={`project-card ${styles.card} ${featured ? styles.featured : ""}`}>
      {featured && <AegisArtwork />}
      {repo?.name === relay && <PipelineGraphic />}
      {repo?.name === "gatehouse-mcp" && <CreditGraphic />}
      {repo?.name === "cloudsentinel" && <PostureGraphic />}
      {repo?.name === "autotriage-soar-dashboard" && <CaseGraphic />}
      <div className="project-card-body">
        <div className="flex flex-wrap justify-between gap-2 items-center">
          <p className="eyebrow">{featured ? "Featured project" : slug ? "Case study" : repo?.name || "Public repository"}</p>
          <VideoLink slug={slug} />
        </div>
        <h3>
          {slug ? <Link href={`/projects/${slug}`}>{title}</Link> : title}
        </h3>
        {summary && <p>{summary}</p>}
        {!!stack.length && <div className="tag-row">{stack.slice(0, 4).map(s => <span key={s}>{s}</span>)}</div>}
        {note && repo && (
          <details className={styles.note}>
            <summary>Design trade-off<span className="sr-only"> for {title}</span></summary>
            <p>{note.decision}</p>
            <a href={`${repo.url}/blob/main/${note.path}`}>View supporting {note.path.includes("REPORT") ? "report" : "source"} <span aria-hidden="true">→</span></a>
          </details>
        )}
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

export async function ProjectGrid({ preview = false }: { preview?: boolean }) {
  const { projects, fallback } = await getProjects();
  // Keep the homepage independent of repository push dates and GitHub outages.
  if (preview) {
    const picks = [aegis.slug, relay, "gatehouse-mcp", "eazy-route"];
    return (
      <div className={`project-grid ${styles.grid}`}>
        {picks.map(slug => {
          const study = projects.find(p => p.slug === slug);
          return study ? <ProjectCard key={slug} project={study} /> : null;
        })}
      </div>
    );
  }
  const spotlight = projects.find(p => p.repo?.name === aegis.slug);
  const rest = projects.filter(p => p !== spotlight && p.repo);
  // Keep Relay beside Aegis, then preserve recency, with profile and site source last.
  const rank = ({ repo }: Project) =>
    repo?.name === relay ? -1 : Number(repo?.name === "Portfolio" || repo?.name === owner);
  rest.sort((a, b) => rank(a) - rank(b));
  const studies = projects.filter(p => !p.repo);
  const count = rest.length + Number(!!spotlight);
  return (
    <>
      {<h2 className={styles.count}>{count} public {count === 1 ? "repository" : "repositories"}</h2>}
      <div className={`project-grid ${styles.grid}`}>
        {spotlight && <ProjectCard project={spotlight} />}
        {rest.map(p =>
          <ProjectCard key={p.repo?.url ?? p.slug} project={p} />
        )}
      </div>
      {!!studies.length && (
        <section className={styles.studies}>
          <h2 className={styles.count}>Additional case studies</h2>
          <div className="project-grid">
            {studies.map(p => <ProjectCard key={p.slug} project={p} />)}
          </div>
        </section>
      )}
      {fallback && <p className={styles.notice}>GitHub is temporarily unavailable. Showing a saved list of projects.</p>}
    </>
  );
}
