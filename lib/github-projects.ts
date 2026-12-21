/** Only normalized, public repository metadata leaves the server. */
export interface Repository {
  name: string;
  description: string;
  url: string;
  homepage?: string;
  language?: string;
  topics: string[];
  pushed: string;
}

type GitHubRow = {
  name: string;
  owner: { login: string };
  private: boolean;
  description?: string | null;
  homepage?: string | null;
  language?: string | null;
  topics?: string[];
  pushed_at?: string;
  updated_at?: string;
};

export function publicHomepage(value?: string | null) {
  if (!value || !/^https:\/\//i.test(value)) return;
  try {
    const url = new URL(value);
    if (url.protocol === "https:" && !url.username && !url.password) return url.href;
  } catch { /* Invalid homepage metadata should not break a project card. */ }
}

export async function fetchRepositories(owner: string): Promise<Repository[]> {
  const repos = new Map<string, Repository>();
  const headers: Record<string, string> = { Accept: "application/vnd.github+json" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const login = owner.toLowerCase();
  const signal = AbortSignal.timeout(14000);

  for (let page = 1; ; page++) {
    const url = `https://api.github.com/users/${encodeURIComponent(owner)}/repos?type=owner&sort=full_name&per_page=100&page=${page}`;
    const response = await fetch(url, { headers, signal, next: { revalidate: 300 } });
    if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
    const rows: GitHubRow[] = await response.json();
    if (!Array.isArray(rows)) throw new Error("Unexpected repository list");
    for (const row of rows) {
      if (row.private !== false || row.owner?.login?.toLowerCase() !== login) continue;
      const key = row.name.toLowerCase();
      repos.set(key, {
        name: row.name,
        description: row.description?.trim() || "",
        url: `https://github.com/${owner}/${row.name}`,
        homepage: publicHomepage(row.homepage),
        language: row.language || undefined,
        topics: row.topics || [],
        pushed: row.pushed_at || row.updated_at || ""
      });
    }
    if (rows.length < 100) break;
  }
  return [...repos.values()].sort((a, b) => b.pushed.localeCompare(a.pushed) || a.name.localeCompare(b.name));
}
