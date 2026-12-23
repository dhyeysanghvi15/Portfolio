import type { Metadata } from "next";
import { CareerEmail } from "@/components/CareerEmail";
import { PageIntro } from "@/components/PageIntro";
import { profile } from "@/data/profile";
import styles from "@/components/Career.module.css";

const title = "Contact | Dhyey Sanghvi";
const description =
  "Contact me about full-time cloud security, security automation and backend engineering roles. I’m based in Tempe, Arizona and open to relocating across the United States.";
const url = "https://dhyeysanghvi.com/contact";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, images: ["/share/contact"] },
  twitter: { title, description, card: "summary_large_image", images: ["/share/contact"] }
};

const { email, phone, linkedin, github } = profile.contact;

export default function ContactPage() {
  return (
    <main id="content" className="page-shell">
      <PageIntro
        eyebrow="Contact"
        title="Get in touch"
        description="I’m open to full-time roles in cloud security, security automation and backend engineering. A short email about the role and your team is the best way to reach me."
      />
      <div className={styles.contact}>
        <section id="email" className={styles.emailPanel} aria-labelledby="contact-heading">
          <h2 className="eyebrow" id="contact-heading">Email Dhyey</h2>
          <CareerEmail email={email} />
          <div className={styles.location}>
            <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" fill="none"
              strokeWidth="1.6" aria-hidden="true">
              <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.6" />
            </svg>
            <div>
              <p>Tempe, Arizona</p>
              <p>Open to relocation across the United States</p>
            </div>
          </div>
        </section>
        <section className={styles.directory} aria-label="Résumé, profiles and phone">
          <a href="/resume.pdf" download="Dhyey_Sanghvi_Resume.pdf">
            <span>Download résumé</span>
            <span>PDF · 2 pages</span>
            <svg viewBox="0 0 20 20" width="18" height="18" stroke="currentColor" fill="none"
              strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M10 2v11m-4-4 4 4 4-4M3 13v4h14v-4" />
            </svg>
          </a>
          <a href={linkedin}>
            <span>LinkedIn</span><span>Professional profile</span><span aria-hidden="true">→</span>
          </a>
          <a href={github}>
            <span>GitHub</span><span>Code and projects</span><span aria-hidden="true">→</span>
          </a>
          <a href={"tel:" + phone.replace(/[^+\d]/g, "")}>
            <span>Phone</span><span>{phone}</span><span aria-hidden="true">→</span>
          </a>
        </section>
      </div>
    </main>
  );
}
