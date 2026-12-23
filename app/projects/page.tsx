import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { ProjectGrid } from "@/components/ProjectCard";
import { PageIntro } from "@/components/PageIntro";

const title = "Projects | Dhyey Sanghvi";
const description = "Explore cloud investigations, audit log recovery and AI agent authorization through case studies and interactive demos.";
const url = "https://dhyeysanghvi.com/projects";
const images = ["/share/projects"];

export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { title, description, url, images },
  twitter: { title, description, images, card: "summary_large_image" }
};
export const revalidate = 300;

export default function ProjectsPage() {
  return (
    <main id="content" className="page-shell">
      <PageIntro eyebrow="Project portfolio" title="Projects and case studies"
        description="Explore my work in cloud security, incident response and software engineering. Open a case study to see what I built, how I tested it and which trade-offs shaped the design." />
      <ProjectGrid />
      <div className="project-note">
        <a className="text-link" href={profile.contact.github}>GitHub profile</a>
      </div>
    </main>
  );
}
