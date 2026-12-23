import { CaseIntro, Decisions, ProjectResults } from "@/components/CaseEvidence";
import { featured } from "@/data/featured";
import { isFeatured } from "@/lib/project-status";
import { Architecture } from "@/components/Architecture";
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

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = profile.projects.find(p => p.slug === slug);
  if (!study) return {};
  const url = `https://dhyeysanghvi.com/projects/${slug}`;
  const title = slug === aegis.slug
    ? "Aegis | Cloud cost and security case study by Dhyey Sanghvi"
    : `${study.title} | Engineering case study by ${profile.name}`;
  const description = isFeatured(slug) ? featured[slug].summary : study.summary;
  const cover = covers[slug];
  const images = cover ? [cover] : undefined;
  return {
    title, description, alternates: { canonical: url },
    openGraph: { title, description, url, images },
    twitter: { card: cover ? "summary_large_image" : "summary", title, description, images }
  };
}

const covers: Record<string, string> = {
  "aegis-cloud": "/share/aegis-cloud",
  "relay-telemetry": "/share/relay-telemetry",
  "gatehouse-mcp": "/share/gatehouse-mcp"
};

const walkthroughs: Record<string, [string, string][]> = {
  "eazy-route": [
    ["Schedule", "An appointment connects a clinician to a visit. The agency dashboard summarizes visit counts."],
    ["Route", "The routing service calculates trip distances between visits and makes mileage available to the agency API."],
    ["Report", "The dashboard groups trips into reporting periods for mileage and reimbursement review."]
  ]
};

export default async function ProjectDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = profile.projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const listing = (await getProjects()).projects.find(p => p.slug === project.slug);
  if (project.slug === aegis.slug) return <AegisCaseStudy repo={listing?.repo} />;

  if (isFeatured(slug)) {
    return (
      <main id="content" className="page-shell max-w-5xl pt-10">
        <Link className="text-link" href="/projects">← All projects</Link>
        <CaseIntro slug={slug} repo={listing?.repo} />
        <ProjectResults slug={slug} />
        <Decisions slug={slug} />
        <Architecture slug={slug} />
        <ProjectVideo slug={slug} />
        <section className="border-t border-border pt-7">
          <h2 className="text-2xl font-semibold">Limits and next steps</h2>
          <p className="mt-4 text-muted">{project.security}</p>
          <p className="mt-3 text-muted">{project.next}</p>
          <div className="tag-row">{project.stack.map(tech => <span key={tech}>{tech}</span>)}</div>
        </section>
        <nav aria-label="Next steps" className="mt-9 flex flex-wrap gap-6">
          <Link className="text-link" href="/projects">Explore other projects →</Link>
          <Link className="text-link" href="/contact">Discuss this project →</Link>
        </nav>
      </main>
    );
  }

  const steps = walkthroughs[project.slug];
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
          <h2 className="text-xl font-semibold">What I&apos;d improve next</h2>
          <p className="mt-3 text-sm text-muted">{project.next}</p>
        </section>
      </div>
    </main>
  );
}
