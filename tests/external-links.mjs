// Probe only links to the portfolio owner's public GitHub pages. Never send a token.
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const root = ".next/server/app";
const links = new Set();
for (const path of readdirSync(root, { recursive: true })) {
  if (!path.endsWith(".html")) continue;
  const markup = readFileSync(join(root, path), "utf8").replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  for (const [, href] of markup.matchAll(/<a\b[^>]*\shref="(https:\/\/[^"]+)"/gi)) {
    const url = new URL(href.replaceAll("&amp;", "&"));
    if (url.username || url.password || url.port) continue;
    if (url.hostname !== "dhyeysanghvi15.github.io" &&
      !(url.hostname === "github.com" && /^\/dhyeysanghvi15(?:\/|$)/.test(url.pathname))) continue;
    url.hash = "";
    url.search = "";
    links.add(url.href);
  }
}
if (!links.size) throw new Error("No project links found. Run npm run build first.");

let passed = 0;
const pending = [...links];
async function check() {
  while (pending.length) {
    const href = pending.shift();
    try {
      const response = await fetch(href, { method: "HEAD", redirect: "manual", signal: AbortSignal.timeout(12000) });
      if (response.ok) passed++;
      else if ([404, 410].includes(response.status)) {
        console.error("Missing", response.status, href);
        process.exitCode = 1;
      } else {
        console.warn("Needs review", response.status, href);
      }
    } catch (error) {
      console.warn("Could not verify", href, error.message);
    }
  }
}

await Promise.all([check(), check()]);
console.log(`Verified ${passed} out of ${links.size} public source and demo links.`);
if (passed === 0) process.exitCode = 1;
