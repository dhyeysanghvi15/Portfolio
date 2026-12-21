import type { Metadata } from "next";
import Link from "next/link";
import { ProjectGrid } from "@/components/ProjectCard";
import { StageExample } from "@/components/StageExample";
import { profile } from "@/data/profile";

export const revalidate = 300;

const title = "Dhyey Sanghvi | Cloud security and AI engineering";
const description =
  "I test AI agents and Salesforce access controls at CloudFountain. Explore my work on cloud risk, audit logs and secure integrations.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url: "https://dhyeysanghvi.com", siteName: profile.name, type: "website" },
  twitter: { title, description, card: "summary_large_image" }
};

const checks = [
  {
    title: "Review access",
    detail: "I review OAuth 2.0 scopes and Salesforce permissions to check which records an integration can read or edit."
  },
  {
    title: "Test the rules",
    detail: "I compare an agent’s request through the Model Context Protocol (MCP) with a direct API call to see which layer blocks an invalid update."
  },
  {
    title: "Verify the result",
    detail: "I read the record back, check it against the agent’s reply and the API response, and document how to repeat the test."
  }
];

export default function HomePage() {
  const current = profile.experience.find(role => role.company === "CloudFountain Inc.")!;
  const previous = profile.experience.find(role => role.company === "Projacs International")!;
  return (
    <main id="content">
      <section className="home-hero page-shell" aria-labelledby="intro">
        <div>
          <p className="eyebrow">
            <span className="status-dot" aria-hidden="true" /> Now at {current.company}
          </p>
          <h1 id="intro">I test what AI agents <span>can read and change.</span></h1>
          <p className="hero-description">
            I’m {profile.name}, a {current.role}. I review cloud access
            and test whether AI agents follow the same Salesforce rules as human users.
          </p>
          <div className="button-row">
            <Link className="button-primary" href="/projects">Explore projects <span aria-hidden="true">→</span></Link>
            <Link className="button-secondary" href="/experience">View experience</Link>
          </div>
          <p className="hero-footnote">{profile.education.degree} · {profile.education.school}, 2026</p>
        </div>
        <StageExample />
      </section>

      <section className="page-shell home-projects" aria-labelledby="projects">
        <div className="section-title-row">
          <div>
            <p className="eyebrow">Independent projects</p>
            <h2 id="projects">What I’m building</h2>
          </div>
          <Link className="text-link" href="/projects">All projects →</Link>
        </div>
        <ProjectGrid preview />
      </section>

      <section className="page-shell content-section" aria-labelledby="current-work">
        <div className="section-title-row">
          <div>
            <p className="eyebrow">{current.company} · {current.dates.replace(" - ", " – ")}</p>
            <h2 id="current-work">How I test a Salesforce integration</h2>
          </div>
        </div>
        <div className="focus-grid">
          {checks.map(({ title, detail }, i) => (
            <article className="focus-card" key={title}>
              <span className="eyebrow" aria-hidden="true">0{i + 1}</span>
              <h3>{title}</h3>
              <p>{detail}</p>
            </article>
          ))}
        </div>
        <Link className="text-link inline-block mt-6" href="/skills">Explore my toolkit →</Link>
      </section>

      <section className="page-shell content-section" aria-labelledby="prior-work">
        <div className="proof-strip">
          <div>
            <p className="eyebrow">Earlier experience</p>
            <h2 id="prior-work">{previous.company}</h2>
            <span>{previous.role} · 2024</span>
          </div>
          <div><strong>1 TB+</strong><span>Security telemetry processed</span></div>
          <div><strong>12</strong><span>AWS regions monitored</span></div>
          <div><strong>40%</strong><span>Reduction in threat detection time</span></div>
        </div>
      </section>

      <section className="page-shell">
        <div className="contact-banner">
          <div>
            <p className="eyebrow">Let’s connect</p>
            <h2>Have a security challenge in mind?</h2>
            <p>Let’s talk about how I can contribute to your team.</p>
          </div>
          <Link className="button-primary" href="/contact">Start a conversation <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </main>
  );
}
