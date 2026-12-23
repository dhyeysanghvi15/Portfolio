/** Only public, fixed project names and public GitHub URLs are used. */
export const projectNames = ["aegis-cloud", "relay-telemetry", "gatehouse-mcp"] as const;
export type ProjectName = typeof projectNames[number];

export function isFeatured(name: string): name is ProjectName {
  return projectNames.some(value => value === name);
}

export type Check = { label: string; href: string; date: string; status?: string };
type Run = {
  id: number; head_branch: string; status: string; conclusion: string | null;
  updated_at: string; head_sha: string; event: string;
};
type Published = { tag_name: string; published_at: string; draft: boolean; prerelease: boolean };

const owner = "dhyeysanghvi15";
// Retain the public evidence when GitHub is rate-limited. Recorded builds
// are explicitly dated and never described as the current state of main.
const records: Record<ProjectName, { ci: [number, string]; pages: [number, string] }> = {
  "aegis-cloud": { ci: [51073118871, "2026-12-22T13:47:26Z"], pages: [50803353555, "2026-12-21T12:45:51Z"] },
  "relay-telemetry": { ci: [51073130983, "2026-12-22T13:47:01Z"], pages: [50796827218, "2026-12-21T12:06:50Z"] },
  "gatehouse-mcp": { ci: [51073120332, "2026-12-22T13:46:15Z"], pages: [50799583555, "2026-12-21T12:22:22Z"] }
};

const validDate = (s: string) => typeof s === "string" && Number.isFinite(Date.parse(s));

async function get<T>(name: ProjectName, path: string): Promise<T | null> {
  try {
    const response = await fetch(`https://api.github.com/repos/${owner}/${name}/${path}`, {
      headers: { Accept: "application/vnd.github+json" },
      redirect: "error",
      signal: AbortSignal.timeout(12000),
      next: { revalidate: 3600 }
    });
    return response.ok ? await response.json() as T : null;
  } catch {
    return null;
  }
}

export async function projectStatus(name: ProjectName) {
  if (!isFeatured(name)) throw new Error("Unknown project");
  const base = `https://github.com/${owner}/${name}`;
  const [ci, pages, releases] = await Promise.all([
    get<{workflow_runs: Run[]}>(name, "actions/workflows/ci.yml/runs?branch=main&event=push&per_page=1"),
    get<{workflow_runs: Run[]}>(name, "actions/workflows/pages.yml/runs?branch=main&status=success&per_page=10"),
    get<Published[]>(name, "releases?per_page=10")
  ]);
  const main = (r: Run) => r?.head_branch === "main" && Number.isSafeInteger(r.id) && r.id > 0 &&
    /^[a-f0-9]{40}$/.test(r.head_sha) && validDate(r.updated_at);
  const check = ci?.workflow_runs?.[0];
  const deploy = Array.isArray(pages?.workflow_runs) ? pages.workflow_runs.find(r =>
    main(r) && r.status === "completed" && r.conclusion === "success" &&
    (r.event === "push" || r.event === "workflow_dispatch")) : null;
  const release = Array.isArray(releases) ? releases.find(r =>
    !r?.draft && !r?.prerelease && validDate(r?.published_at) && typeof r.tag_name === "string" && r.tag_name) : null;

  const activity: Check[] = [];
  const saved = records[name];
  if (check && main(check) && check.event === "push") {
    const status = check.status !== "completed" ? "Running" : check.conclusion === "success" ? "Passed" :
      check.conclusion === "failure" ? "Failed" : (check.conclusion || "Unknown").replaceAll("_", " ");
    activity.push({ label: "Main branch checks", status, href: base + "/actions/runs/" + check.id, date: check.updated_at });
  } else {
    activity.push({ label: "Recorded build", status: "Passed", href: base + "/actions/runs/" + saved.ci[0], date: saved.ci[1] });
  }
  activity.push(deploy
    ? { label: "Last successful demo deployment", href: base + "/actions/runs/" + deploy.id, date: deploy.updated_at }
    : { label: "Recorded demo deployment", href: base + "/actions/runs/" + saved.pages[0], date: saved.pages[1] });
  if (release) activity.push({ label: "Latest release", status: release.tag_name, href: base + "/releases/tag/" + encodeURIComponent(release.tag_name), date: release.published_at });
  return activity;
}
