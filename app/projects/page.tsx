import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { ProjectGrid } from "@/components/ProjectCard";
import { PageIntro } from "@/components/PageIntro";

export const metadata: Metadata = { title: "Projects | Dhyey Sanghvi" };
export const revalidate = 300;

export default function ProjectsPage() {
  return (
    <main id="content" className="page-shell">
      <PageIntro eyebrow="Project portfolio" title="Projects and case studies"
        description="Explore my work in cloud security, incident response and software engineering. Each public repository links directly to its source code." />
      <ProjectGrid />
      <div className="project-note">
        <a className="text-link" href={profile.contact.github}>GitHub profile</a>
      </div>
    </main>
  );
}
