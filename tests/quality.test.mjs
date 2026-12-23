import { test } from "node:test";
import assert from "node:assert/strict";
import { projectStatus, projectNames } from "../lib/project-status.ts";
import { featured } from "../data/featured.ts";
import { decisions } from "../data/decisions.ts";

test("a saved verification run stays distinct from live CI, even during an outage", async t => {
  t.mock.method(globalThis, "fetch", async () => { throw Error("offline"); });
  for (const slug of projectNames) {
    const [build, deploy] = await projectStatus(slug);
    assert.match(build.label, /Recorded/);
    assert.match(deploy.label, /Recorded/);
    assert.equal(build.href, "https://github.com/dhyeysanghvi15/" + slug + "/actions/runs/" + featured[slug].run);
    assert.ok(decisions[slug].every(entry => entry.source.startsWith("https://github.com/dhyeysanghvi15/" + slug + "/")));
  }
  await assert.rejects(projectStatus("eazy-route"), /Unknown project/);
});

test("a failing check is reported and a PR build cannot masquerade as a deployment", async t => {
  const run = { status: "completed", head_branch: "main", head_sha: "a".repeat(40), updated_at: "2026-12-23T09:30:00Z" };
  t.mock.method(globalThis, "fetch", async url => {
    if (url.includes("/ci.yml/")) return Response.json({workflow_runs: [{...run, id: 20, event: "push", conclusion: "failure"}]});
    if (url.includes("/pages.yml/")) return Response.json({workflow_runs: [
      {...run, id: 22, event: "pull_request", conclusion: "success"},
      {...run, id: 21, event: "push", conclusion: "success"}
    ]});
    return Response.json([
      { tag_name: "alpha", prerelease: true, published_at: run.updated_at },
      { tag_name: "v1.2", published_at: run.updated_at }
    ]);
  });
  const [check, deploy, release] = await projectStatus("aegis-cloud");
  assert.equal(check.status, "Failed");
  assert.ok(deploy.href.endsWith("/21"));
  assert.equal(release.status, "v1.2");
});
