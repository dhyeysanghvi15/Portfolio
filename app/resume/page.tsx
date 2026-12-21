import type { Metadata } from "next";
import Link from "next/link";
import { aegis, profile } from "@/data/profile";
import styles from "./resume.module.css";

const pdf = "/resume.pdf";
const title = `${profile.name} | Résumé · 2 pages`;
const description =
  "Cloud security and AI agent testing at CloudFountain, plus software engineering projects including Aegis and Relay.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url: "https://dhyeysanghvi.com/resume" },
  twitter: { card: "summary", title, description }
};

export default function ResumePage() {
  return (
    <main id="content" className="page-shell">
      <header className={`page-intro ${styles.intro}`}>
        <p className="eyebrow">Résumé · PDF · 2 pages</p>
        <h1>{profile.name}</h1>
        <p className="intro-description">
          At CloudFountain, I review cloud permissions and test how AI agents use Salesforce.
          I built <Link href={`/projects/${aegis.slug}`}>Aegis</Link> to assess cloud risk and{" "}
          <a href="https://dhyeysanghvi15.github.io/relay-telemetry/">Relay</a> to verify audit logs.
        </p>
        <div className={`button-row ${styles.actions}`}>
          <a href={pdf} download="Dhyey_Sanghvi_Resume.pdf" className="button-primary">
            Download PDF
            <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor"
              strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M10 2v11m-4-4 4 4 4-4M3 13v4h14v-4" />
            </svg>
          </a>
          <a href={pdf} className="button-secondary" target="_blank" rel="noopener noreferrer"
            aria-label="Open PDF in a new tab">
            Open PDF
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor"
              strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3.5 12.5 12.5 3.5M4 3.5h8.5V12" />
            </svg>
          </a>
          <a href={`mailto:${profile.contact.email}`} className="text-link">Email me</a>
        </div>
      </header>
      <p className={styles.mobile}>Choose Open PDF to view both pages on your phone.</p>
      <iframe src={pdf} className={styles.viewer} title={`${profile.name} résumé, two-page PDF`} />
    </main>
  );
}
