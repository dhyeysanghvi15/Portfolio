import { ProjectVideo } from "@/components/ProjectVideo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { aegis, profile } from "@/data/profile";
import { AegisCaseStudy } from "@/components/AegisCaseStudy";

import { getProjects } from "@/lib/projects";
import { ProjectLinks } from "@/components/ProjectCard";
export const revalidate = 300;

export function generateStaticParams() {
  return profile.projects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const study = profile.projects.find(p => p.slug === params.slug);
  if (!study) return {};
  if (study.slug !== aegis.slug) {
    const title = `${study.title} | Engineering case study by ${profile.name}`;
    const description = study.summary;
    return { title, description, openGraph: { title, description, url: `https://dhyeysanghvi.com/projects/${study.slug}` }, twitter: { card: "summary", title, description } };
  }
  const title = "Aegis | Cloud cost and security case study by Dhyey Sanghvi";
  const description = aegis.summary;
  return {
    title,
    description,
    openGraph: { title, description, url: `https://dhyeysanghvi.com/projects/${aegis.slug}` },
    twitter: { card: "summary", title, description }
  };
}

const walkthroughs: Record<string, [string, string][]> = {
  "relay-telemetry": [
    ["Publish", "A Go producer sends events to Kafka. The source manifest records the expected IDs and destinations."],
    ["Interrupt", "Pause the worker or fail a ClickHouse write. Check the backlog as the consumer falls behind."],
    ["Reconcile", "Resume processing and compare stored IDs with the manifest. Look for duplicates, missing IDs and misrouted events."]
  ],
  "gatehouse-mcp": [
    ["Request", "An MCP tool sends a request ID and action to FastAPI. Open Policy Agent evaluates the caller’s permissions."],
    ["Review", "An independent reviewer approves a sensitive request. PostgreSQL records the outcome."],
    ["Retry", "Repeat the request with the same ID. The gateway returns the recorded decision without applying the credit again."]
  ],
  "eazy-route": [
    ["Schedule", "An appointment connects a clinician to a visit. The agency dashboard summarizes visit counts."],
    ["Route", "The routing service calculates trip distances between visits and makes mileage available to the agency API."],
    ["Report", "The dashboard groups trips into reporting periods for mileage and reimbursement review."]
  ]
};

export default async function ProjectDetailPage({
  params
}: {
  params: { slug: string };
}) {
  const project = profile.projects.find((item) => item.slug === params.slug);

  if (!project) {
    notFound();
  }

  const listing = (await getProjects()).projects.find(p => p.slug === project.slug);
  if (project.slug === aegis.slug) return <AegisCaseStudy repo={listing?.repo} />;

  const steps = walkthroughs[project.slug];
  const evidence = project.slug === "relay-telemetry" ? "blob/main/docs/benchmark.md" : project.slug === "gatehouse-mcp" ? "blob/main/tests/test_workflow.py" : null;
  return (
    <main id="content" className="mx-auto max-w-4xl px-4 py-20">
      <Link href="/projects" className="text-link inline-block mb-8">← All projects</Link>
      <p className="text-xs uppercase tracking-[0.35em] text-muted">Case study</p>
      <h1 className="mt-4 text-4xl font-semibold md:text-5xl">
        {project.title}
      </h1>
      <p className="mt-4 text-lg text-muted">{project.summary}</p>

      {listing?.repo && <ProjectLinks project={{ ...listing, slug: undefined }} />}
      <div className="mt-8 tag-row">{project.stack.map(tech => <span key={tech}>{tech}</span>)}</div>
      <ProjectVideo slug={project.slug} />
      {steps && (
        <section className="mt-10" aria-labelledby="flow">
          <h2 id="flow" className="text-xl font-semibold">How it works</h2>
          <p className="mt-2 text-sm text-muted">Expand a step to follow the data.</p>
          <ol className="mt-4 grid gap-3 md:grid-cols-3">
            {steps.map(([label, detail], index) => (
              <li key={label} className="glass rounded-2xl border border-border">
                <details open={index === 0}>
                  <summary className="cursor-pointer p-5 font-semibold">
                    <span className="text-muted mr-2">0{index + 1}</span>{label}
                  </summary>
                  <p className="px-5 pb-5 text-sm leading-6 text-muted">{detail}</p>
                </details>
              </li>
            ))}
          </ol>
        </section>
      )}
      <div className="mt-10 grid gap-8">
        <section className="glass rounded-2xl border border-border p-6">
          <h2 className="text-xl font-semibold">Problem</h2>
          <p className="mt-3 text-sm text-muted">{project.problem}</p>
        </section>
        <section className="glass rounded-2xl border border-border p-6">
          <h2 className="text-xl font-semibold">Approach</h2>
          <p className="mt-3 text-sm text-muted">{project.approach}</p>
        </section>
        <section className="glass rounded-2xl border border-border p-6">
          <h2 className="text-xl font-semibold">Security considerations</h2>
          <p className="mt-3 text-sm text-muted">{project.security}</p>
        </section>
        <section className="glass rounded-2xl border border-border p-6">
          <h2 className="text-xl font-semibold">Results</h2>
          <p className="mt-3 text-sm text-muted">{project.results}</p>
          {listing?.repo && evidence && (
            <a className="text-link inline-block mt-4" href={`${listing.repo.url}/${evidence}`}>
              {project.slug === "relay-telemetry" ? "Read the benchmark methodology" : "Inspect the transaction tests"} →
            </a>
          )}
          <div className="mt-4 flex flex-wrap gap-2">
            {project.metrics.map((metric) => (
              <span
                key={metric}
                className="rounded-full border border-border px-3 py-1 text-xs"
              >
                {metric}
              </span>
            ))}
          </div>
        </section>
        <nav aria-label="Next steps" className="flex flex-wrap gap-6">
          <Link className="text-link" href="/projects">Explore other projects →</Link>
          <Link className="text-link" href="/contact">Discuss this project →</Link>
        </nav>
        <section className="glass rounded-2xl border border-border p-6">
          <h2 className="text-xl font-semibold">What I'd improve next</h2>
          <p className="mt-3 text-sm text-muted">{project.next}</p>
        </section>
      </div>
    </main>
  );
}
