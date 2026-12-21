import { TerminalPanel } from "@/components/TerminalPanel";

import { getProjects } from "@/lib/projects";

export const revalidate = 300;

export default async function PlaygroundPage() {
  const { projects } = await getProjects();
  return (
    <main className="min-h-screen">
      <TerminalPanel titles={projects.map(p => p.title)} />
    </main>
  );
}
