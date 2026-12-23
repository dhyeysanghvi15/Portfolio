import { FaAws, FaSalesforce } from "react-icons/fa";
import { SiApachekafka, SiDocker, SiGo, SiPostgresql, SiPython, SiReact } from "react-icons/si";
import styles from "./home.module.css";
import { posts } from "./blog/posts";
import type { Metadata } from "next";
import Link from "next/link";
import { ProjectGrid } from "@/components/ProjectCard";
import { StageExample } from "@/components/StageExample";
import { profile } from "@/data/profile";

export const revalidate = 300;

const title = "Dhyey Sanghvi | Cloud security and backend engineering";
const description =
  "I build APIs and security tools for cloud and AI systems. Explore my work at CloudFountain, AWS telemetry pipelines and interactive engineering case studies.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/", types: { "application/rss+xml": "/blog/feed.xml" } },
  openGraph: { images: ["/share/portfolio"], title, description, url: "https://dhyeysanghvi.com", siteName: profile.name, type: "website" },
  twitter: { images: ["/share/portfolio"], title, description, card: "summary_large_image" }
};

const tools = [
  ["AWS", FaAws, "cloud-security"], ["Python", SiPython, "cloud-security"],
  ["Go language", SiGo, "backend"], ["Kafka", SiApachekafka, "backend"],
  ["PostgreSQL", SiPostgresql, "backend"], ["Docker", SiDocker, "detection"],
  ["React", SiReact, "backend"], ["Salesforce", FaSalesforce, "ai-security"]
] as const;

const outcomes = [
  ["1 TB+", "of security data processed", "Projacs · AWS pipeline", "/experience#projacs"],
  ["40%", "less time to detect threats", "Projacs · Monitoring", "/experience#projacs"],
  ["25,959", "IDs verified per second", "Relay · Single-host benchmark", "/projects/relay-telemetry#results"],
  ["6 → 1", "parallel approvals, one credit", "Gatehouse · Transaction test", "/projects/gatehouse-mcp#results"]
];

const structured = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": "https://dhyeysanghvi.com/#site", url: "https://dhyeysanghvi.com/", name: profile.name },
    {
      "@type": "ProfilePage", url: "https://dhyeysanghvi.com/",
      isPartOf: { "@id": "https://dhyeysanghvi.com/#site" },
      mainEntity: {
        "@type": "Person", name: profile.name, url: "https://dhyeysanghvi.com/",
        sameAs: [profile.contact.github, profile.contact.linkedin],
        alumniOf: { "@type": "CollegeOrUniversity", name: profile.education.school },
        worksFor: { "@type": "Organization", name: "CloudFountain Inc." },
        jobTitle: "Cybersecurity and AI Engineer Intern",
        knowsAbout: ["Cloud security", "Backend engineering", "AI agent security", "Detection engineering"]
      }
    }
  ]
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
  return (
    <main id="content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structured).replace(/</g, "\u003c") }} />
      <section className={`home-hero page-shell ${styles.hero}`} aria-labelledby="intro">
        <div>
          <p className="eyebrow">
            <span className="status-dot" aria-hidden="true" /> Open to full-time roles
          </p>
          <h1 id="intro">{profile.name}<span>Cloud security &amp; backend engineering</span></h1>
          <p className="hero-description">
            I build APIs and tools that help teams investigate cloud activity and control what AI agents can change.
            At CloudFountain, I test those controls in Salesforce.
          </p>
          <p className={styles.location}>
            <svg viewBox="0 0 24 24" width="17" height="17" stroke="currentColor" strokeWidth="1.8" fill="none" aria-hidden="true">
              <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.6" />
            </svg>
            Tempe, AZ · Open to relocation across the U.S.
          </p>
          <div className="button-row">
            <Link className="button-primary" href="/projects">Explore projects <span aria-hidden="true">→</span></Link>
            <a className="button-secondary" href="/resume.pdf" download="Dhyey_Sanghvi_Resume.pdf">
              Download résumé
              <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
                <path d="M10 2v11m-4-4 4 4 4-4M3 13v4h14v-4" />
              </svg>
            </a>
            <Link className={`text-link ${styles.contact}`} href="/contact">Contact me <span aria-hidden="true">→</span></Link>
          </div>
          <p className={styles.education}>ASU · B.S. Computer Science, 2026 <a href="#about">About me</a></p>
        </div>
        <StageExample />
      </section>

      <section className="page-shell" aria-label="Engineering results and tools">
        <ul className={styles.outcomes}>
          {outcomes.map(([value, label, source, href]) => (
            <li key={value}>
              <Link href={href}>
                <strong>{value}</strong>
                <span>{label}</span>
                <small>{source} <span aria-hidden="true">→</span></small>
              </Link>
            </li>
          ))}
        </ul>
        <ul className={styles.stack} aria-label="Technologies linked to work examples">
          {tools.map(([name, Icon, area]) => (
            <li key={name}>
              <Link href={`/skills#${area}`}><Icon aria-hidden="true" />{name}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="page-shell home-projects" aria-labelledby="projects">
        <div className="section-title-row">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 id="projects">Engineering case studies</h2>
          </div>
          <Link className="text-link" href="/projects">All projects →</Link>
        </div>
        <ProjectGrid preview />
      </section>

      <section className="page-shell content-section" aria-labelledby="current-work">
        <div className="section-title-row">
          <div>
            <p className="eyebrow">{current.company} · Full-time · {current.dates.replace(" - ", " – ")}</p>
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
        <Link className="text-link inline-block mt-6 ml-6" href="/experience">Work history →</Link>
      </section>

      <section className="page-shell content-section" aria-labelledby="notes">
        <div className="section-title-row">
          <div>
            <p className="eyebrow">From the blog</p>
            <h2 id="notes">Engineering notes</h2>
          </div>
          <Link className="text-link" href="/blog">All articles →</Link>
        </div>
        <ul className="note-list">
          {posts.slice(0, 3).map(post => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`}>
                <span className="eyebrow">{post.category}</span>
                <strong>{post.title}</strong>
                <small>{post.minutes} min read <span aria-hidden="true">→</span></small>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="about" className="page-shell content-section" aria-labelledby="about-title">
        <div className={styles.about}>
          <div>
            <p className="eyebrow">About me</p>
            <h2 id="about-title">From Doha to Tempe</h2>
            <p className={styles.bio}>
              I grew up in Doha, Qatar. In high school, I helped run a Toastmasters Gavel Club,
              where I welcomed new members and organized workshops for a community of more than 75 students.
              That’s where I learned to start with an example when I’m explaining something unfamiliar.
            </p>
            <svg className={styles.route} viewBox="0 0 350 116" fill="none" aria-hidden="true">
              <path d="M0 101H350M15 100V75H32V100M40 100V51L60 38V100M49 58V89M55 55V89M70 100C68 40 91 40 89 100M80 54V34M65 100H110M94 100V71H107V100" stroke="currentColor" strokeWidth="1.8" />
              <circle cx="281" cy="62" r="17" fill="#eab472" />
              <path d="M211 101L249 76L263 84L300 65L344 101M242 101L272 89L279 92L296 82L325 101" fill="#e1eee9" stroke="currentColor" strokeWidth="1.8" />
              <path d="M320 100V51M310 62V71Q310 77 320 77M330 58V64Q330 70 320 70" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              <path d="M104 51Q173 -18 249 51" stroke="currentColor" strokeWidth="1.8" strokeDasharray="5 5" />
              <circle cx="104" cy="51" r="4" fill="currentColor" /><circle cx="249" cy="51" r="4" fill="currentColor" />
            </svg>
            <p className={styles.bio}>
              I moved to Tempe to study computer science at Arizona State University. I graduated in
              May 2026 with a concentration in cybersecurity, a minor in mathematics and a certificate
              in applied business data analytics.
            </p>
            <p className={styles.bio}>
              My interests in backend engineering and security came together at Projacs. I helped
              build a pipeline that let analysts search AWS activity logs from 12 regions in one place
              and trace how a single event unfolded.
            </p>
            <div className={styles.links}>
              <Link className="text-link" href="/education">Education <span aria-hidden="true">→</span></Link>
              <Link className="text-link" href="/experience#toastmasters">Student leadership <span aria-hidden="true">→</span></Link>
            </div>
          </div>
          <div className={styles.story}>
            <h3>What a job in HR taught me about security</h3>
            <p>
              At ASU, I wrote Python scripts to check more than 350 faculty profiles for duplicates.
              Helping colleagues work through errors taught me how little a label like “possible duplicate”
              tells you. To make a decision, you need to see which details match and which don’t.
            </p>
            <p>
              I bring that lesson to cloud security. If I’m going to interrupt someone’s day
              with an alert, I owe them a clear explanation of what changed, why it matters and what to check next.
            </p>
            <h3>How I work with a team</h3>
            <p>
              At CloudFountain, I work full-time on cloud security and AI integrations. When I test
              a change, I want a teammate to be able to repeat the test without me in the room.
              I document the request, the rule I expect to apply and what actually changed in Salesforce.
            </p>
            <p>
              For example, if an AI agent refuses to advance a deal, did it follow its instructions
              or did Salesforce block the update? I try the same change directly through the API.
              That tells our team whether the rule would still hold if the agent behaved differently tomorrow.
            </p>
            <div className={styles.links}>
              <Link className="text-link" href="/experience#asu">My work at ASU <span aria-hidden="true">→</span></Link>
              <Link className="text-link" href="/experience#cloudfountain">CloudFountain <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="page-shell">
        <div className="contact-banner">
          <div>
            <p className="eyebrow">Let’s connect</p>
            <h2>Hiring for your engineering team?</h2>
            <p>I’m looking for full-time roles in cloud security, security automation and backend development.</p>
          </div>
          <Link className="button-primary" href="/contact">Start a conversation <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </main>
  );
}
