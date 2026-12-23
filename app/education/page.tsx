import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { PageIntro } from "@/components/PageIntro";

const title = "Education | Dhyey Sanghvi";
const description = "I graduated from Arizona State University in May 2026 with a B.S. in Computer Science, a cybersecurity concentration and a mathematics minor.";
const url = "https://dhyeysanghvi.com/education";
const images = ["/share/education"];

export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { title, description, url, images },
  twitter: { title, description, images, card: "summary_large_image" }
};

export default function EducationPage() {
  const e = profile.education;
  return (
    <main id="content" className="page-shell">
      <PageIntro eyebrow="Education" title="Computer science and cybersecurity"
        description="At Arizona State University, I paired computer science with mathematics and applied business data analytics." />
      <section className="education-card">
        <div className="section-title-row">
          <span className="eyebrow">{e.school}</span>
          <span className="graduation-badge">Graduated {e.graduation}</span>
        </div>
        <h2>Bachelor of Science in Computer Science</h2>
        <p className="degree-focus">Cybersecurity concentration</p>
        <p className="text-muted">{e.dates.replace(" - ", " – ")} · Tempe, Arizona</p>
        <div className="education-details">
          <div><span className="eyebrow">Minor</span><h3>{e.minor}</h3></div>
          <div><span className="eyebrow">Certificate</span><h3>{e.certificate}</h3></div>
        </div>
        <p className="text-muted">{e.activities}</p>
        <div className="tag-row">{e.skills.map(skill => <span key={skill}>{skill}</span>)}</div>
      </section>
      <section className="education-card secondary-education">
        <p className="eyebrow">Earlier education</p>
        <h2>{e.secondary.school}</h2>
        <p>{e.secondary.degree} · GPA {e.secondary.gpa}</p>
        <p className="text-muted">{e.secondary.dates.replace(" - ", " – ")}</p>
      </section>
    </main>
  );
}
