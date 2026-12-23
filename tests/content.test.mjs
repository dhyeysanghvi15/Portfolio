import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { posts } from "../app/blog/posts.ts";
import { profile } from "../data/profile.ts";

test("one résumé for all downloads and the embedded viewer", () => {
  const files = readdirSync("public", { recursive: true });
  assert.deepEqual(files.filter(file => /resume.*\.pdf$/i.test(file)), ["resume.pdf"]);
  assert.equal(readFileSync("public/resume.pdf").subarray(0, 5).toString(), "%PDF-");
  for (const file of ["app/page.tsx", "app/contact/page.tsx", "app/resume/page.tsx"]) {
    const links = readFileSync(file, "utf8").match(/"[^"]+\.pdf"/gi);
    assert.ok(links?.includes('"/resume.pdf"'), file);
  }
});

test("public walkthroughs, captions and article covers have matching studies", () => {
  const slugs = new Set(profile.projects.map(project => project.slug));
  assert.equal(slugs.size, profile.projects.length);
  assert.equal(new Set(posts.map(post => post.slug)).size, posts.length);
  assert.ok(slugs.has("eazy-route"));
  assert.ok(!readdirSync("public/demos").some(file => /eazy[-_ ]?route/i.test(file)));
  for (const post of posts) {
    assert.ok(slugs.has(post.project), post.slug);
    assert.notEqual(post.project, "eazy-route");
    for (const ext of ["mp4", "jpg", "vtt"]) {
      assert.ok(statSync("public/demos/" + post.project + "." + ext).size > 0);
    }
    assert.match(readFileSync("public/demos/" + post.project + ".vtt", "utf8"), /^WEBVTT/);
    assert.ok(statSync("public/blog/" + post.slug + ".png").size > 0);
  }
});

test("static internal navigation resolves to a page, route or public file", () => {
  const paths = new Set(["/", "/blog/feed.xml"]);
  for (const file of readdirSync("app", { recursive: true })) {
    if (file.endsWith("/page.tsx")) paths.add("/" + file.slice(0, -9));
  }
  for (const file of readdirSync("public", { recursive: true })) paths.add("/" + file);
  for (const item of profile.projects) paths.add("/projects/" + item.slug);
  for (const item of posts) paths.add("/blog/" + item.slug);
  for (const dir of ["app", "components"]) {
    for (const file of readdirSync(dir, { recursive: true }).filter(name => name.endsWith(".tsx"))) {
      const source = readFileSync(dir + "/" + file, "utf8");
      for (const [, path] of source.matchAll(/\bhref="(\/[^"#?]*)(?:[#?][^"]*)?"/g)) {
        assert.ok(paths.has(path), file + " links to " + path);
      }
    }
  }
});
