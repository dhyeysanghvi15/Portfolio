import { projectNotes } from "@/data/project-notes";
import { featured as studies } from "@/data/featured";
import { isFeatured } from "./project-status";
import { aegis, profile } from "@/data/profile";
import { fetchRepositories, type Repository } from "./github-projects";

export const owner = profile.contact.github.split("/").filter(Boolean).pop()!;
export const relay = "relay-telemetry";

// These captions make the site usable when GitHub is down. A successful response
// always determines membership, including removals and newly public repositories.
const highlights: Array<[string, string, string, string[], string?]> = [
  [aegis.slug, aegis.title, aegis.summary, aegis.stack, aegis.demo],
  [relay, "Relay", "Pause an audit log consumer, interrupt a database write and replay the backlog. Relay checks every event against its source to show which records arrived late, went missing or appeared twice.", ["Go", "Kafka", "ClickHouse", "Grafana"], "https://dhyeysanghvi15.github.io/relay-telemetry/"],
  ["gatehouse-mcp", "Gatehouse", "See how an MCP gateway applies policy, requires an independent reviewer for sensitive requests and prevents an approved action from running twice.", ["MCP", "OPA", "PostgreSQL"], "https://dhyeysanghvi15.github.io/gatehouse-mcp/"],
  ["HygieiaOS", "HygieiaOS", "A voice-first health companion with offline answers and an encrypted vault for private records.", ["TypeScript", "PWA", "Web Crypto"]],
  ["cloudsentinel", "CloudSentinel", "Review AWS access policies, investigate CloudTrail events and test how a configuration change affects cloud security.", ["Python", "AWS", "IAM"]],
  ["detection-pack-lab", "Detection Pack Lab", "Replay synthetic logs against 20 Sigma rules and compare expected detections with actual results in CI.", ["Sigma", "Elastic", "Python"]],
  ["autotriage-soar-dashboard", "AutoTriage", "Trace a security alert through deduplication, enrichment and scoring. Replay the same events to compare different routing decisions.", ["FastAPI", "SQLite", "Prometheus"]],
  ["ThreatOps", "ThreatOps", "Work through ten simulated incidents using Kibana queries, event timelines and evidence for containment decisions.", ["Kibana", "KQL", "MITRE ATT&CK"]],
  ["Portfolio", "Portfolio", "The source for this site, including the GitHub project feed and technical case studies.", ["Next.js", "TypeScript"], "https://dhyeysanghvi.com"],
  ["dhyeysanghvi15", "GitHub Profile", "My profile README introduces my engineering interests and links to my work.", ["Markdown"]],
  ["Student-DBMS", "Student DBMS", "A Python application for managing student records in a database.", ["Python"]],
  ["FaceRecognitionAttendanceSystem", "Face Recognition Attendance System", "", ["Python"]],
  ["Healthcare-Automation-System", "Healthcare Automation System", "", ["RBAC"]]
];

export interface Project {
  title: string;
  summary: string;
  stack: string[];
  slug?: string;
  repo?: Repository;
}

const identifier = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, "");

function snapshot(): Repository[] {
  return highlights.map(([name, , description, topics, homepage]) => ({
    name, description, homepage, topics, pushed: "", url: `${profile.contact.github}/${name}`
  }));
}

export function mergeProjects(repositories: Repository[]): Project[] {
  const remaining = new Map(profile.projects.map(item => [identifier(item.slug), item]));
  const projects = repositories.map((repo): Project => {
    const key = identifier(repo.name);
    const study = remaining.get(key);
    const featured = highlights.find(([name]) => name.toLowerCase() === repo.name.toLowerCase());
    const source = { ...repo, homepage: repo.homepage ?? featured?.[4] };
    if (study) {
      remaining.delete(key);
      return {
        ...study, repo: source,
        summary: isFeatured(study.slug) ? studies[study.slug].summary : study.summary
      };
    }
    const stack = [...new Set([repo.language, ...repo.topics].filter((s): s is string => !!s))];
    return {
      repo: source,
      title: featured?.[1] || repo.name.replace(/[-_]+/g, " "),
      summary: projectNotes[repo.name]?.summary || featured?.[2] || repo.description,
      stack: featured?.[3] || stack
    };
  });
  return [...projects, ...Array.from(remaining.values(), project =>
    isFeatured(project.slug) ? { ...project, summary: studies[project.slug].summary } : project
  )];
}

export async function getProjects() {
  try {
    const repositories = await fetchRepositories(owner);
    return { projects: mergeProjects(repositories), fallback: false };
  } catch (error) {
    console.warn("Could not refresh public project list", error instanceof Error ? error.message : "GitHub unavailable");
    return { projects: mergeProjects(snapshot()), fallback: true };
  }
}
