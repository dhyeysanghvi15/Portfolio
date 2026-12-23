import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { profile } from "@/data/profile";
import styles from "@/components/Career.module.css";

const title = "Technical skills | Dhyey Sanghvi";
const description =
  "Explore my cloud security reviews, backend services, AI access controls and detection tests through the code and decisions behind each project.";
const url = "https://dhyeysanghvi.com/skills";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, images: ["/share/skills"] },
  twitter: { title, description, card: "summary_large_image", images: ["/share/skills"] }
};

const github = profile.contact.github;
const areas = [
  {
    id: "cloud-security",
    title: "Cloud security",
    tools: ["AWS IAM", "CloudTrail", "S3", "KMS", "Python"],
    example: "At Projacs, I restricted access to an S3 data lake and logged who used it. In Aegis, I connected simulated billing records to permission changes to investigate unexpected cloud costs.",
    links: [
      ["Aegis case study", "/projects/aegis-cloud"],
      ["Aegis source", github + "/aegis-cloud"],
      ["Investigating cloud spend", "/blog/cloud-spend-investigations"]
    ]
  },
  {
    id: "backend",
    title: "Backend engineering",
    tools: ["Go", "Kafka", "ClickHouse", "PostgreSQL", "Airflow", "React"],
    example: "A duplicate audit record can hide a missing one in the total count. I built Relay to compare each event’s ID and destination against the original list after a database outage.",
    links: [
      ["Relay case study", "/projects/relay-telemetry"],
      ["Relay source", github + "/relay-telemetry"],
      ["Finding missing events", "/blog/missing-audit-events"],
      ["AutoTriage React dashboard", github + "/autotriage-soar-dashboard"]
    ]
  },
  {
    id: "ai-security",
    title: "AI agent security",
    tools: ["OAuth 2.0", "Salesforce", "MCP", "FastAPI", "Open Policy Agent"],
    example: "At CloudFountain, I test which records an agent can change in Salesforce. In my Gatehouse project, I used a separate reviewer and a request ID to keep retries from issuing a credit twice.",
    links: [
      ["Gatehouse case study", "/projects/gatehouse-mcp"],
      ["Gatehouse source", github + "/gatehouse-mcp"],
      ["Testing approvals", "/blog/safe-agent-retries"]
    ]
  },
  {
    id: "detection",
    title: "Detection engineering",
    tools: ["Sigma", "Elasticsearch", "Suricata", "Docker", "pytest", "GitHub Actions"],
    example: "I wrote 20 Sigma rules and a Python test suite to check which events trigger alerts. A replay of 100 labeled synthetic events produced all 28 expected alerts.",
    links: [
      ["Detection Pack Lab source", github + "/detection-pack-lab"],
      ["AutoTriage source", github + "/autotriage-soar-dashboard"],
      ["Network monitoring at Keepet", "/experience#keepet"]
    ]
  }
];

export default function SkillsPage() {
  return (
    <main id="content" className="page-shell">
      <PageIntro
        eyebrow="Technical skills"
        title="Skills in practice"
        description="I build and test systems that control access, move data and flag suspicious activity. These examples pair the tools I use with the work they support."
      />
      <div className={styles.areas}>
        {areas.map(area => (
          <section key={area.id} id={area.id} className={styles.area} aria-labelledby={area.id + "-heading"}>
            <div>
              <h2 id={area.id + "-heading"}>{area.title}</h2>
              <ul className={styles.tools} aria-label={area.title + " tools"}>
                {area.tools.map(tool => <li key={tool}>{tool}</li>)}
              </ul>
            </div>
            <div>
              <p>{area.example}</p>
              <div className={styles.references}>
                {area.links.map(([label, href]) => href.startsWith("/") ? (
                  <Link key={href} href={href}>{label} <span aria-hidden="true">→</span></Link>
                ) : (
                  <a key={href} href={href}>{label} <span aria-hidden="true">→</span></a>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
