import { test } from "node:test";
import assert from "node:assert/strict";
import { fetchRepositories, publicHomepage } from "../lib/github-projects.ts";

const repo = (name, attributes = {}) => ({
  name, owner: { login: "octo" }, private: false, ...attributes
});

test("page through GitHub, preserving public forks, archives and special repo names", async t => {
  const rows = Array.from({length: 100}, (_, i) => repo("app" + i));
  const page2 = [
    repo("Portfolio"), repo("octo"), repo("fork", { fork: true }),
    repo("old", { archived: true }), repo("secret", { private: true }),
    repo("foreign", { owner: { login: "different" } }), repo("APP1"),
    repo("just-published", { pushed_at: "2026-12-21T00:00:00Z", homepage: "https://example.com/demo" })
  ];
  const requests = [];
  t.mock.method(globalThis, "fetch", async url => {
    requests.push(url);
    return Response.json(requests.length === 1 ? rows : page2);
  });
  const result = await fetchRepositories("octo");
  assert.equal(requests.length, 2);
  assert.ok(requests[1].includes("per_page=100&page=2"));
  assert.equal(result.length, 105);
  assert.deepEqual(result.slice(0, 1).map(r => r.name), ["just-published"]);
  assert.equal(result[0].homepage, "https://example.com/demo");
  for (const name of ["Portfolio", "octo", "fork", "old"]) assert.ok(result.some(r => r.name === name));
  assert.ok(!result.some(r => ["secret", "foreign"].includes(r.name)));
});

test("a failed second page does not publish a partial list", async t => {
  t.mock.method(globalThis, "fetch", async url => url.endsWith("page=1")
    ? Response.json(Array.from({length: 100}, (_, i) => repo("item" + i)))
    : new Response(null, {status: 403}));
  await assert.rejects(fetchRepositories("octo"), /403/);
});

test("only absolute HTTPS homepages without credentials become live links", () => {
  for (const value of [null, "", "/app", "http://site.test", "javascript:alert(1)", "https://username@site.test"]) {
    assert.equal(publicHomepage(value), undefined);
  }
  assert.equal(publicHomepage("https://site.test"), "https://site.test/");
});
