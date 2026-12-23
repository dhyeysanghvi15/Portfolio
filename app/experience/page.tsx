import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { profile } from "@/data/profile";
import styles from "@/components/Career.module.css";

const title = "Experience | Dhyey Sanghvi";
const description =
  "My work at CloudFountain, Projacs, Arizona State University and Keepet Containers, from network monitoring to testing how AI agents use Salesforce.";
const url = "https://dhyeysanghvi.com/experience";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, images: ["/share/experience"] },
  twitter: { title, description, card: "summary_large_image", images: ["/share/experience"] }
};

const roles = [
  {
    id: "cloudfountain",
    mark: "CF",
    company: "CloudFountain Inc.",
    role: "Cybersecurity and AI Engineer Intern",
    format: "Full-time · Remote",
    summary: "I test which Salesforce records an AI agent can read or change. I compare the agent’s reply with the API response and the saved record to check what actually happened.",
    details: [
      "Connected the agent to a Salesforce development environment using OAuth 2.0 and the Model Context Protocol (MCP).",
      "Tested deal amounts and required next steps with validation rules on and off to identify whether the agent or Salesforce blocked a change.",
      "Reviewed cloud permissions against NIST and CIS guidance and documented safeguards against data exposure in AI applications."
    ]
  },
  {
    id: "projacs",
    mark: "PI",
    company: "Projacs International",
    summary: "I built an Apache Airflow pipeline that processed more than 1 TB of security data and reduced API telemetry latency from 2 seconds to 300 milliseconds. Our CloudTrail monitoring cut threat detection time by 40%.",
    details: [
      "Normalized AWS CloudTrail events across 12 regions in Python so analysts could search them together in Elasticsearch.",
      "Set up an S3 data lake for more than 100 users with restricted IAM permissions, KMS encryption and access logging."
    ]
  },
  {
    id: "asu",
    mark: "ASU",
    company: "Human Resources Office - ASU",
    display: "Arizona State University · Human Resources",
    summary: "I automated checks on more than 350 faculty profiles using Python and Excel macros, cutting manual data entry by 75%.",
    details: [
      "Improved SQL queries for payroll and onboarding requests.",
      "Flagged duplicate records and reviewed access to employee data with IT before quarterly audits."
    ]
  },
  {
    id: "keepet",
    mark: "KC",
    company: "Keepet Containers",
    summary: "I tuned Suricata rules for more than 50 GB of daily network logs, reducing false positives by 26%.",
    details: [
      "Deployed Suricata in Docker and combined firewall, DHCP and application logs in Elasticsearch to reconstruct incidents.",
      "Mapped findings to MITRE ATT&CK to help prioritize fixes."
    ]
  },
  {
    id: "toastmasters",
    mark: "TI",
    company: "Toastmasters International",
    format: "Student leadership",
    summary: "I organized workshops and cultural events for a community of more than 75 students.",
    details: [
      "Welcomed new Gavels Club members through orientation sessions and followed up to help them stay involved."
    ]
  }
];

export default function ExperiencePage() {
  return (
    <main id="content" className="page-shell">
      <PageIntro
        eyebrow="Experience"
        title="Work and leadership"
        description="I started in network monitoring and data automation. Today I review cloud permissions and test how AI agents interact with enterprise software."
      />
      <ol className={styles.timeline} aria-label="Work and leadership history">
        {roles.map(entry => {
          const position = profile.experience.find(item => item.company === entry.company)!;
          const company = entry.display ?? position.company;
          return (
            <li key={entry.id} id={entry.id} className={styles.position}>
              <div className={styles.dates}>
                <p>{position.dates.replace(" - ", " – ")}</p>
                <p>{position.location}</p>
                {entry.format && <p>{entry.format}</p>}
              </div>
              <span className={styles.mark} aria-hidden="true">{entry.mark}</span>
              <article className={styles.job}>
                <p className={styles.company}>{company}</p>
                <h2>{entry.role ?? position.role}</h2>
                <p className={styles.summary}>{entry.summary}</p>
                <details className={styles.details}>
                  <summary>
                    <span aria-hidden="true" />
                    {entry.id === "toastmasters" ? "Leadership details" : "Role details"}
                    <span className="sr-only"> at {company}</span>
                  </summary>
                  <ul>
                    {entry.details.map(detail => <li key={detail}>{detail}</li>)}
                  </ul>
                </details>
              </article>
            </li>
          );
        })}
      </ol>
    </main>
  );
}
