import { TerminalPanel } from "@/components/TerminalPanel";

import { getProjects } from "@/lib/projects";

export const revalidate = 300;

export default async function PlaygroundPage() {
  const { projects } = await getProjects();
  return (
    <main id="content" className="min-h-screen">
      <h1 className="sr-only">Project terminal</h1>
      <TerminalPanel titles={projects.map(p => p.title)} />
    </main>
  );
}
