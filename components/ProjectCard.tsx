import Link from "next/link";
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
  return (
    <div className={styles.actions}>
      {slug && <Link href={`/projects/${slug}`}>Case study →</Link>}
      {repo?.homepage && <a href={repo.homepage} target="_blank" rel="noopener noreferrer"
        aria-label={`Open ${title} demo`}>{repo.name.toLowerCase() === "portfolio" ? "Live site" : "Live demo"} <ExternalIcon /></a>}
      {repo && <a href={repo.url} target="_blank" rel="noopener noreferrer"
        aria-label={`View ${title} on GitHub`}>{repo.name.toLowerCase() === "portfolio" ? "Site source" : "GitHub"} <ExternalIcon /></a>}
    </div>
  );
}

function RelayArtwork() {
  return (
    <div className={styles.art} aria-hidden="true">
      <svg viewBox="0 0 364 172" fill="none">
        {[30, 86, 142].map((y, i) => (
          <g key={y} transform={`translate(0 ${y})`}>
            <path d="M5 0H359" stroke="#93cec5" strokeOpacity=".25" strokeDasharray="3 5" />
            {Array.from({ length: 11 }, (_, j) => {
              const missing = i === 1 && j > 3 && j < 7;
              const replay = i === 2 && j > 3 && j < 7;
              return <rect key={j} x={19+j*30} y={-8} width="22" height="16" rx="4"
                stroke={missing ? "#f5b576" : "none"} strokeDasharray="3 2"
                fill={missing ? "none" : replay ? "#f5b576" : "#79d6c5"} opacity={0.5+(j%4)*0.16}/>;
            })}
          </g>
        ))}
        <path d="M180 99v27m-5-5 5 5 5-5" stroke="#f5b576" strokeWidth="1.5"/>
      </svg>
      <div><span>Ingest</span><span>Detect gaps</span><span>Replay</span></div>
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const featured = project.repo?.name === relay;
  const { repo, slug, title, summary, stack } = project;
  return (
    <article className={`project-card ${styles.card} ${featured ? styles.featured : ""}`}>
      {featured && <RelayArtwork />}
      <div className="project-card-body">
        <p className="eyebrow">{featured ? "Featured project" : slug ? "Case study" : repo?.name || "Public repository"}</p>
        <h3>
          {slug ? <Link href={`/projects/${slug}`}>{title}</Link> : title}
        </h3>
        {summary && <p>{summary}</p>}
        {!!stack.length && <div className="tag-row">{stack.slice(0, 4).map(s => <span key={s}>{s}</span>)}</div>}
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

export async function ProjectGrid({ preview = false }: { preview?: boolean }) {
  const { projects, fallback } = await getProjects();
  const spotlight = projects.find(p => p.repo?.name === relay);
  const rest = projects.filter(p => p !== spotlight && p.repo);
  // Keep the profile and site source accessible alongside all other repositories.
  const isMeta = (p: Project) => Number(p.repo?.name === "Portfolio" || p.repo?.name === owner);
  rest.sort((a, b) => isMeta(a) - isMeta(b));
  const studies = projects.filter(p => !p.repo);
  const count = rest.length + Number(!!spotlight);
  return (
    <>
      {!preview && <h2 className={styles.count}>{count} public {count === 1 ? "repository" : "repositories"}</h2>}
      <div className={`project-grid ${styles.grid}`}>
        {spotlight && <ProjectCard project={spotlight} />}
        {(preview ? rest.slice(0, 3) : rest).map(p =>
          <ProjectCard key={p.repo?.url ?? p.slug} project={p} />
        )}
      </div>
      {!preview && !!studies.length && (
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
