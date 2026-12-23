// Run in the repository root after a production build. No server or network required.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const build = ".next/server/app";
if (!existsSync(join(build, "index.html"))) throw new Error("Run npm run build before checking links.");
const origin = "https://dhyeysanghvi.com";
const files = dir => readdirSync(dir, { withFileTypes: true }).flatMap(entry =>
  entry.isDirectory() ? files(join(dir, entry.name)) : [join(dir, entry.name)]);
const relative = (file, base) => file.slice(base.length).replaceAll("\\", "/");
const publicFiles = new Map(files("public").map(file => [relative(file, "public"), file]));
const pages = new Map();
const endpoints = new Map();
const errors = new Set();
const check = (valid, message) => { if (!valid) errors.add(message); };
let checked = 0;

for (const file of files(build)) {
  const name = relative(file, build);
  if (/\/(?:_|\[|\.)/.test(name)) continue;
  if (name.endsWith(".body")) endpoints.set(name.slice(0, -5), file);
  if (!name.endsWith(".html")) continue;
  const path = name === "/index.html" ? "/" : name.slice(0, -5);
  // Drop inline Flight data, comments and style rules before scanning React's HTML.
  const html = readFileSync(file, "utf8").replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>|<!--[\s\S]*?-->/gi, "");
  pages.set(path, html);
}

function verify(from, raw) {
  let url, path, hash;
  try {
    url = new URL(raw.replaceAll("&amp;", "&"), origin + from);
    if (url.origin !== origin) return;
    path = decodeURIComponent(url.pathname).replace(/\/$/, "") || "/";
    hash = decodeURIComponent(url.hash.slice(1));
  } catch {
    errors.add(from + " contains an invalid URL " + raw);
    return;
  }
  if (path.startsWith("/_next/")) return;
  checked++;
  if (/\.pdf$/i.test(path)) check(path === "/resume.pdf", from + " references an unexpected PDF " + raw);
  const page = pages.get(path);
  if (page !== undefined) {
    if (hash && hash !== "top") check(page.includes('id="' + hash + '"'), from + " links to missing anchor " + raw);
    return;
  }
  const file = publicFiles.get(path) ?? endpoints.get(path);
  check(file && statSync(file).size > 0, from + " links to missing route or file " + raw);
}

for (const [route, html] of pages) {
  for (const match of html.matchAll(/\s(?:href|src|poster)="([^"]*)"/gi)) verify(route, match[1]);
  for (const tag of html.match(/<meta\b[^>]+>/gi) ?? []) {
    if (/(?:name|property)="(?:og:image|twitter:image)"/.test(tag)) verify(route, tag.match(/content="([^"]*)"/)?.[1] ?? "");
  }
}

check([...publicFiles.keys()].filter(path => /\.pdf$/i.test(path) && /resume/i.test(path)).length === 1, "Expected just one public résumé");
const resume = pages.get("/resume") ?? "";
const resumeUses = resume.match(/<(?:a|iframe)\b[^>]*(?:href|src)="[^"]*\.pdf[^"]*"[^>]*>/gi) ?? [];
check(resumeUses.some(tag => tag.startsWith("<iframe")), "Missing résumé viewer");
check(resumeUses.some(tag => /\bdownload(?:=|\s)/.test(tag)), "Missing résumé download");
check(!/<iframe\b[^>]*src="(?!\/resume\.pdf")/.test(resume), "Unexpected résumé viewer source");
check(resumeUses.every(tag => /(?:href|src)="\/resume\.pdf"/.test(tag)), "All résumé controls must use /resume.pdf");
const pdf = publicFiles.get("/resume.pdf");
check(pdf && readFileSync(pdf).subarray(0, 5).toString() === "%PDF-", "Missing or invalid /resume.pdf");

for (const project of ["aegis-cloud", "relay-telemetry", "gatehouse-mcp"]) {
  const html = pages.get("/projects/" + project) ?? "";
  check(html.includes('id="architecture"') && html.includes("architecture-title"), "Missing architecture for " + project);
  check(html.includes('id="walkthrough"') && html.includes("<video"), "Missing video for " + project);
  for (const ext of ["mp4", "vtt", "jpg"]) {
    const file = "/demos/" + project + "." + ext;
    check(html.includes('"' + file + '"'), "Missing media reference " + file);
  }
}
const capstone = pages.get("/projects/eazy-route");
check(capstone && !/<video\b|id="architecture"|\/demos\/eazy-route/.test(capstone), "Check Eazy Route case study and media");
check(![...publicFiles.keys()].some(path => /^\/demos\/eazy-route\./.test(path)), "Unexpected Eazy Route media");

function routesIn(path, pattern) {
  const file = endpoints.get(path);
  check(file, "Missing " + path + " build artifact");
  if (!file) return new Set();
  const targets = new Set();
  for (const [, url] of readFileSync(file, "utf8").matchAll(pattern)) {
    verify(path, url);
    targets.add(url.replace(/\/$/, ""));
  }
  return targets;
}

const sitemap = routesIn("/sitemap.xml", /<loc>([^<]+)<\/loc>/g);
const rss = routesIn("/blog/feed.xml", /<item>[^]*?<link>([^<]+)<\/link>/g);
check(rss.size >= 3, "Expected at least three engineering notes in RSS");
for (const route of ["/", "/projects", "/resume", "/blog"]) check(pages.has(route), "Missing page " + route);
for (const [path, html] of pages) {
  if (path.startsWith("/projects/") || path.startsWith("/blog/")) {
    check(sitemap.has(origin + path), "Missing sitemap entry for " + path);
  }
  if (path.startsWith("/blog/")) {
    check(rss.has(origin + path), "Missing feed entry for " + path);
    check(html.includes("#walkthrough"), path + " should link to a project walkthrough");
  }
}

if (errors.size) {
  for (const error of errors) console.error(error);
  process.exitCode = 1;
} else {
  console.log(`Verified ${pages.size} pages and ${checked} local references, including media, RSS and sitemap.`);
}
